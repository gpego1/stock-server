import { IsNotEmpty } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsNotEmpty({ message: 'Price is required' })
  price: number;

  @IsNotEmpty({ message: 'MinimumStock is required' })
  minimumStock: number;

  @IsNotEmpty({ message: 'Active is required' })
  active: boolean;

  constructor(
    name: string,
    price: number,
    minimumStock: number,
    active: boolean,
  ) {
    this.name = name;
    this.price = price;
    this.minimumStock = minimumStock;
    this.active = active;
  }
}