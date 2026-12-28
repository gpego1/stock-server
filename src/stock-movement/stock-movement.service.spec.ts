import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { productMock, userMock } from '../../test/mocks/entities.mock.js';
import { createRepositoryMock } from '../../test/mocks/repository.mock.js';
import { MovementType } from '../enums/movement.type.enum.js';
import { ProductEntity } from '../products/entities/product.entity.js';
import { StockMovementEntity } from './entities/stock-movement.entity.js';
import { StockMovementService } from './stock-movement.service.js';

describe('StockMovementService', () => {
  let service: StockMovementService;
  const products = createRepositoryMock([productMock(), productMock({ id: 2, active: false })]);
  const users = createRepositoryMock([userMock()]);
  const manager = {
    findOne: vi.fn(async (entity: unknown, options: { where: { id: number } }) =>
      entity === ProductEntity ? products.findOne(options) : users.findOne(options),
    ),
    // Postgres returns SUM as a string
    query: vi.fn(async () => [{ current_stock: '5' }]),
    save: vi.fn(async (movement: StockMovementEntity) => Object.assign(movement, { id: 99 })),
  };
  const dto = { type: MovementType.OUT, quantity: 5, productId: 1, userId: 1 };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        StockMovementService,
        { provide: getRepositoryToken(StockMovementEntity), useValue: createRepositoryMock() },
        {
          provide: DataSource,
          useValue: { transaction: (run: (m: typeof manager) => unknown) => run(manager) },
        },
      ],
    }).compile();
    service = module.get(StockMovementService);
  });

  it('records an OUT movement up to the current stock', async () => {
    expect(await service.create(dto)).toMatchObject({
      id: 99,
      type: 'OUT',
      quantity: 5,
      note: null,
      productId: 1,
      userId: 1,
    });
  });

  it('locks the product before reading its stock', async () => {
    await service.create(dto);
    expect(manager.findOne).toHaveBeenCalledWith(ProductEntity, {
      where: { id: 1 },
      lock: { mode: 'pessimistic_write' },
    });
    const productCall = manager.findOne.mock.calls.findIndex(([entity]) => entity === ProductEntity);
    expect(manager.findOne.mock.invocationCallOrder[productCall]).toBeLessThan(
      manager.query.mock.invocationCallOrder[0],
    );
  });

  it('answers 409 when the stock is not enough', async () => {
    await expect(service.create({ ...dto, quantity: 6 })).rejects.toThrow(
      new ConflictException('Insufficient stock'),
    );
    expect(manager.save).not.toHaveBeenCalled();
  });

  it('records an IN movement above the current stock', async () => {
    const result = await service.create({ ...dto, type: MovementType.IN, quantity: 100, note: 'Compra' });
    expect(result).toMatchObject({ type: 'IN', quantity: 100, note: 'Compra' });
  });

  it('blocks only IN movements for an inactive product', async () => {
    await expect(service.create({ ...dto, productId: 2, type: MovementType.IN })).rejects.toThrow(
      new ConflictException('The product is not active'),
    );
    expect(manager.save).not.toHaveBeenCalled();
    expect(await service.create({ ...dto, productId: 2 })).toMatchObject({ productId: 2, type: 'OUT' });
  });

  it('answers 404 when the user or product does not exist', async () => {
    await expect(service.create({ ...dto, userId: 999 })).rejects.toThrow(NotFoundException);
    await expect(service.create({ ...dto, productId: 999 })).rejects.toThrow(NotFoundException);
    expect(manager.save).not.toHaveBeenCalled();
  });
});
