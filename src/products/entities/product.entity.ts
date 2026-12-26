import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CategoryEntity } from '../../category/entities/category.entity.js';
import { SupplierEntity } from '../../supplier/entities/supplier.entity.js';

@Entity('products')
export class ProductEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'code', length: 50, nullable: false , unique: true})
  code: string;

  @Column({ name: 'name', length: 150, nullable: false })
  name: string;

  @Column({ name: 'price', type: 'decimal', scale: 2, precision: 10 })
  price: number;

  @Column({ name: 'minimum_stock', nullable: false })
  minimumStock: number;

  @Column({ name: 'active', nullable: false })
  active: boolean;

  @ManyToOne(
    () => (CategoryEntity),
    (category) => category.products,
    { nullable: false }
    )
  @JoinColumn({ name: 'category_id' })
  category: CategoryEntity;

  @ManyToOne(
    () => (SupplierEntity),
    { nullable: false }
  )
  @JoinColumn({ name: 'supplier_id' })
  supplier: SupplierEntity;
}