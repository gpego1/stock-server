import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { categoryMock, productMock, supplierMock } from '../../test/mocks/entities.mock.js';
import { queryErrorMock } from '../../test/mocks/query-error.mock.js';
import { createRepositoryMock } from '../../test/mocks/repository.mock.js';
import { CategoryEntity } from '../category/entities/category.entity.js';
import { SupplierEntity } from '../supplier/entities/supplier.entity.js';
import { ProductEntity } from './entities/product.entity.js';
import { ProductsService } from './products.service.js';

describe('ProductsService', () => {
  let service: ProductsService;
  let products: ReturnType<typeof createRepositoryMock>;
  const dto = { name: 'Mouse', price: 80.5, minimumStock: 3, active: true, categoryId: 1, supplierId: 1 };

  beforeEach(async () => {
    // Postgres returns decimal columns as strings
    products = createRepositoryMock([productMock({ price: '150.00' as unknown as number })]);
    const module = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: getRepositoryToken(ProductEntity), useValue: products },
        { provide: getRepositoryToken(CategoryEntity), useValue: createRepositoryMock([categoryMock()]) },
        { provide: getRepositoryToken(SupplierEntity), useValue: createRepositoryMock([supplierMock()]) },
      ],
    }).compile();
    service = module.get(ProductsService);
  });

  it('returns the price as a number, the category name and the supplier', async () => {
    const expected = {
      id: 1,
      code: 'original-code',
      name: 'Teclado',
      price: 150,
      minimumStock: 5,
      active: true,
      categoryName: 'Periféricos',
      supplier: supplierMock(),
    };
    const relations = { category: true, supplier: true };
    expect(await service.listAll()).toEqual([expected]);
    expect(await service.getProductById(1)).toEqual(expected);
    expect(products.find).toHaveBeenCalledWith({ relations });
    expect(products.findOne).toHaveBeenCalledWith({ where: { id: 1 }, relations });
  });

  it('creates a product with a uuid code, category and supplier', async () => {
    expect(await service.createProduct(dto)).toMatchObject({ id: 99, name: 'Mouse', price: 80.5 });
    expect(products.save).toHaveBeenCalledWith(
      expect.objectContaining({
        code: expect.stringMatching(/^[0-9a-f-]{36}$/),
        category: expect.objectContaining({ id: 1 }),
        supplier: expect.objectContaining({ id: 1 }),
      }),
    );
  });

  it('throws 404 when the category or supplier does not exist', async () => {
    await expect(service.createProduct({ ...dto, categoryId: 999 })).rejects.toThrow('Category not found');
    await expect(service.createProduct({ ...dto, supplierId: 999 })).rejects.toThrow('Supplier not found');
    expect(products.save).not.toHaveBeenCalled();
  });

  it('updates a product and keeps its code', async () => {
    expect(await service.updateProduct(1, dto)).toMatchObject({ id: 1, name: 'Mouse', price: 80.5 });
    expect(products.save).toHaveBeenCalledWith(expect.objectContaining({ id: 1, code: 'original-code' }));
  });

  it('deletes a product', async () => {
    await service.deleteProduct(1);
    expect(products.delete).toHaveBeenCalledWith(1);
  });

  it('throws 409 when the record is in use', async () => {
    products.delete.mockRejectedValue(queryErrorMock('23001'));
    await expect(service.deleteProduct(1)).rejects.toThrow(ConflictException);
  });

  it('throws 404 for a missing product', async () => {
    await expect(service.getProductById(999)).rejects.toThrow(NotFoundException);
    await expect(service.updateProduct(999, dto)).rejects.toThrow(NotFoundException);
    await expect(service.deleteProduct(999)).rejects.toThrow(NotFoundException);
  });
});
