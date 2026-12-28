import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { MovementType } from '../../enums/movement.type.enum.js';

export class CreateStockMovementDto {
  @IsEnum(MovementType)
  type: MovementType;

  @IsInt()
  @Min(1, { message: 'quantity must be at least 1' })
  @Max(2147483647, {
    message: 'quantity highest value is 2147483647',
  })
  quantity: number;

  @IsOptional()
  @IsString({ message: 'note must be a valid text value' })
  note?: string;

  @IsInt()
  @Max(2147483647, {
    message: 'the id of the product highest value is 2147483647',
  })
  productId: number;

  @IsInt()
  @Max(2147483647, {
    message: 'the id of the user highest value is 2147483647',
  })
  userId: number;
}