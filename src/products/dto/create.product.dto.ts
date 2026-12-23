export class CreateProductDto {
  name: string;
  price: number;
  minimumStock: number;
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