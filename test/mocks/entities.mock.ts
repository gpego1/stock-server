import { CategoryEntity } from '../../src/category/entities/category.entity.js';
import { ProductEntity } from '../../src/products/entities/product.entity.js';
import { SupplierEntity } from '../../src/supplier/entities/supplier.entity.js';
import { UserEntity } from '../../src/users/entities/user.entity.js';

export const categoryMock = (data: Partial<CategoryEntity> = {}): CategoryEntity =>
  Object.assign(new CategoryEntity(), { id: 1, name: 'Periféricos', description: 'Acessórios' }, data);

export const supplierMock = (data: Partial<SupplierEntity> = {}): SupplierEntity =>
  Object.assign(
    new SupplierEntity(),
    { id: 1, name: 'Fornecedor', cnpj: '12345678000199', email: 'f1@mail.com', phone: '11999999999' },
    data,
  );

export const userMock = (data: Partial<UserEntity> = {}): UserEntity =>
  Object.assign(new UserEntity(), { id: 1, name: 'Ana', email: 'ana@mail.com', password: 'old-hash' }, data);

export const productMock = (data: Partial<ProductEntity> = {}): ProductEntity =>
  Object.assign(
    new ProductEntity(),
    {
      id: 1,
      code: 'original-code',
      name: 'Teclado',
      price: 150,
      minimumStock: 5,
      active: true,
      category: categoryMock(),
      supplier: supplierMock(),
    },
    data,
  );
