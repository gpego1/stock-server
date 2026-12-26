export class ProductResponseDto {
  id: number;
  name: string;
  price: number;
  minimumStock: number;
  categoryName: string;


  constructor(id: number, name: string, price: number, minimumStock: number, categoryName: string) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.minimumStock = minimumStock;
    this.categoryName = categoryName;
  }
}