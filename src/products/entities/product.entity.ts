import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('products')
export class ProductEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'name', nullable: false })
  name: string;

  @Column({ name: 'price', type: 'decimal', scale: 2, precision: 10 })
  price: number;

  @Column({ name: 'minimum_stock', nullable: false })
  minimumStock: number;

  @Column({ name: 'active', nullable: false })
  active: boolean;
}