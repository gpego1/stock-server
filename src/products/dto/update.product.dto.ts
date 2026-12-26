import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsString, MaxLength, Min } from 'class-validator';

export class UpdateProductDto {
  @IsNotEmpty({ message: 'Product name is required' })
  @IsString({ message: 'Name must be a string' })
  @MaxLength(150, { message: 'Name must be at most 150 characters long' })
  name: string;

  @IsNotEmpty({ message: 'Product price is required' })
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Price must be a number with at most 2 decimal places' })
  @Min(0, { message: 'Price cannot be negative' })
  price: number;

  @IsNotEmpty({ message: 'Product minimum stock is required' })
  @IsInt({ message: 'MinimumStock must be an integer number' })
  @Min(0, { message: 'MinimumStock cannot be negative' })
  minimumStock: number;

  @IsNotEmpty({ message: 'Product active is required' })
  @IsBoolean({ message: 'Active must be a boolean' })
  active: boolean;

  @IsInt({ message: 'Category id must be a integer number'})
  categoryId: number;

}