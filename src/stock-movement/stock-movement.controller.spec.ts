import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { StockMovementController } from './stock-movement.controller.js';
import { StockMovementService } from './stock-movement.service.js';

describe('StockMovementController', () => {
  let app: INestApplication<App>;
  const service = { create: vi.fn(), getStockMovementById: vi.fn() };
  const body = { type: 'IN', quantity: 5, productId: 1, userId: 1 };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module = await Test.createTestingModule({
      controllers: [StockMovementController],
      providers: [{ provide: StockMovementService, useValue: service }],
    }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(() => app.close());

  it('passes a valid body to the service, with or without a note', async () => {
    service.create.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).post('/stock-movements').send(body).expect(201, { id: 1 });
    expect(service.create).toHaveBeenLastCalledWith(expect.objectContaining(body));

    const withNote = { ...body, note: 'Compra' };
    await request(app.getHttpServer()).post('/stock-movements').send(withNote).expect(201);
    expect(service.create).toHaveBeenLastCalledWith(expect.objectContaining(withNote));
  });

  it.each([
    ['an empty body', {}],
    ['an unknown type', { ...body, type: 'MOVE' }],
    ['a zero quantity', { ...body, quantity: 0 }],
    ['a decimal quantity', { ...body, quantity: 1.5 }],
    ['a quantity above the integer limit', { ...body, quantity: 2147483648 }],
    ['a product id above the integer limit', { ...body, productId: 2147483648 }],
    ['a user id above the integer limit', { ...body, userId: 2147483648 }],
  ])('rejects %s', async (_case, invalidBody) => {
    await request(app.getHttpServer()).post('/stock-movements').send(invalidBody).expect(400);
    expect(service.create).not.toHaveBeenCalled();
  });

  it('passes the id to the service as a number', async () => {
    service.getStockMovementById.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).get('/stock-movements/1').expect(200, { id: 1 });
    expect(service.getStockMovementById).toHaveBeenCalledWith(1);
  });

  it.each(['abc', '2147483648'])('rejects the id %s', async (id) => {
    await request(app.getHttpServer()).get(`/stock-movements/${id}`).expect(400);
    expect(service.getStockMovementById).not.toHaveBeenCalled();
  });
});
