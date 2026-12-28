import { MovementType } from '../../enums/movement.type.enum.js';
import { StockMovementEntity } from '../entities/stock-movement.entity.js';

export class StockMovementResponseDto {
  id: number;
  type: MovementType;
  quantity: number;
  occurredAt: Date;
  note: string | null;
  productId: number;
  productName: string;
  userId: number;
  userName: string;

  constructor(
    id: number,
    type: MovementType,
    quantity: number,
    occurredAt: Date,
    note: string | null,
    productId: number,
    productName: string,
    userId: number,
    userName: string,
  ) {
    this.id = id;
    this.type = type;
    this.quantity = quantity;
    this.occurredAt = occurredAt;
    this.note = note;
    this.productId = productId;
    this.productName = productName;
    this.userId = userId;
    this.userName = userName;
  }

  /** Needs the `product` and `user` relations loaded. */
  static from(movement: StockMovementEntity): StockMovementResponseDto {
    return new StockMovementResponseDto(
      movement.id,
      movement.type,
      movement.quantity,
      movement.occurredAt,
      movement.note ?? null,
      movement.product.id,
      movement.product.name,
      movement.user.id,
      movement.user.name,
    );
  }
}
