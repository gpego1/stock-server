import { IsEmail, IsNotEmpty } from 'class-validator';

export class UpdateSupplierDto {
  @IsNotEmpty({ message: 'The field name is required' })
  name: string;

  @IsEmail(undefined, { message: 'The field has to be a valid email address.' })
  email: string;

  @IsNotEmpty({ message: 'The field has to be a valid email address.' })
  phone: string;
}