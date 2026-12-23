import { IsNotEmpty } from 'class-validator';

export class UpdateProductDto {
  @IsNotEmpty({ message: 'Product name is required' })
  name: string;

  @IsNotEmpty({ message: 'Product price is required' })
  price: number;

  @IsNotEmpty({ message: 'Product minimum stock is required' })
  minimumStock: number;

  @IsNotEmpty({ message: 'Product active is required' })
  active: boolean;
}