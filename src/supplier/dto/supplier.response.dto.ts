export class SupplierResponseDto {
  id: number;
  name: string;
  cnpj: string;
  phone: string;
  email: string;

  constructor(id: number, name: string, cnpj: string, phone: string, email: string) {
    this.id = id;
    this.name = name;
    this.cnpj = cnpj;
    this.phone = phone;
    this.email = email;
  }
}
