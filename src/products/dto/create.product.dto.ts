import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateProductDto {
  @IsNotEmpty({ message: 'Name is required' })
  @IsString({ message: 'Name must be a string' })
  @MaxLength(150, { message: 'Name must be at most 150 characters long' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  name: string;

  @IsNotEmpty({ message: 'Price is required' })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Price must be a number with at most 2 decimal places' },
  )
  @Min(0, { message: 'Price cannot be negative' })
  @Max(9999999999.99, { message: 'Price highest value is 9999999999.99' })
  price: number;

  @IsNotEmpty({ message: 'MinimumStock is required' })
  @IsInt({ message: 'MinimumStock must be an integer number' })
  @Min(0, { message: 'MinimumStock cannot be negative' })
  @Max(2147483647, { message: 'MinimumStock highest value is 2147483647' })
  minimumStock: number;

  @IsNotEmpty({ message: 'Active is required' })
  @IsBoolean({ message: 'Active must be a boolean' })
  active: boolean;

  @IsInt({ message: 'The category id must be a integer number' })
  @Max(2147483647, { message: 'Category id highest value is 2147483647' })
  categoryId: number;

  @IsInt({ message: 'The supplier id must be a integer number' })
  @Max(2147483647, { message: 'Supplier id highest value is 2147483647' })
  supplierId: number;

  constructor(
    name: string,
    price: number,
    minimumStock: number,
    active: boolean,
    categoryId: number,
    supplierId: number,
  ) {
    this.name = name;
    this.price = price;
    this.minimumStock = minimumStock;
    this.active = active;
    this.categoryId = categoryId;
    this.supplierId = supplierId;
  }
}