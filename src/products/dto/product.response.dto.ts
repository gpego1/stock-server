import { SupplierEntity } from '../../supplier/entities/supplier.entity.js';

export class ProductResponseDto {
  id: number;
  code: string;
  name: string;
  price: number;
  minimumStock: number;
  active: boolean;
  categoryName: string;
  supplier: SupplierEntity;


  constructor(id: number, code: string, name: string, price: number, minimumStock: number, active: boolean, categoryName: string, supplier: SupplierEntity) {
    this.id = id;
    this.code = code;
    this.name = name;
    this.price = price;
    this.minimumStock = minimumStock;
    this.active = active;
    this.categoryName = categoryName;
    this.supplier = supplier;
  }
}