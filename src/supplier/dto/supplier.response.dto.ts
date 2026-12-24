export class SupplierResponseDto {
  id: number;
  name: string;
  phone: string;
  cnpj: string;

  constructor(id: number, name: string, phone: string, cnpj: string) {
    this.id = id;
    this.name = name;
    this.phone = phone;
    this.cnpj = cnpj;
  }
}