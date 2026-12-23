export class ProductResponseDto {
  id: number;
  name: string;
  price: number;
  minimumStock: number;


  constructor(id: number, name: string, price: number, minimumStock: number) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.minimumStock = minimumStock;
  }
}