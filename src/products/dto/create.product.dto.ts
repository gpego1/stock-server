import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsString, MaxLength, Min } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty({ message: 'Name is required' })
  @IsString({ message: 'Name must be a string' })
  @MaxLength(150, { message: 'Name must be at most 150 characters long' })
  name: string;

  @IsNotEmpty({ message: 'Price is required' })
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Price must be a number with at most 2 decimal places' })
  @Min(0, { message: 'Price cannot be negative' })
  price: number;

  @IsNotEmpty({ message: 'MinimumStock is required' })
  @IsInt({ message: 'MinimumStock must be an integer number' })
  @Min(0, { message: 'MinimumStock cannot be negative' })
  minimumStock: number;

  @IsNotEmpty({ message: 'Active is required' })
  @IsBoolean({ message: 'Active must be a boolean' })
  active: boolean;

  @IsInt({ message: 'The category id must be a integer number' })
  categoryId: number;

  @IsInt({ message: 'The supplier id must be a integer number' })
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