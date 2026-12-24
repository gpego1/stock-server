import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateSupplierDto {
  @IsNotEmpty({ message: 'The field name is required' })
  name: string;

  @IsNotEmpty({ message:'cnpj cannot be empty' })
  cnpj: string;

  @IsEmail(undefined, { message: 'The field has to be a valid email address.' })
  email: string;

  @IsNotEmpty({ message: 'The field has to be a valid email address.' })
  phone: string;
}