import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { MovementType } from '../../enums/movement.type.enum.js';
import { UserEntity } from '../../users/entities/user.entity.js';
import { ProductEntity } from '../../products/entities/product.entity.js';

@Entity('stock_movements')
export class StockMovementEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'type', length: 3 })
  type: MovementType;

  @Column({ name: 'quantity', type: 'integer' })
  quantity: number;

  @CreateDateColumn({ name: 'occurred_at', type: 'timestamptz' })
  occurredAt: Date;

  @Column({ type: 'text', nullable: true })
  note?: string | null;

  @ManyToOne(() => (ProductEntity), { nullable: false })
  @JoinColumn({ name: 'product_id' })
  product: ProductEntity;

  @ManyToOne(() => (UserEntity), { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;
}