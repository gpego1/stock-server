import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateSupplierDto {
  @IsNotEmpty({ message: 'The field name is required' })
  @IsString({ message: 'Name must be a string' })
  @MaxLength(150, { message: 'Name must be at most 150 characters long' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  name: string;

  @IsNotEmpty({ message: 'cnpj cannot be empty' })
  @Matches(/^[A-Z0-9]{12}[0-9]{2}$/, {
    message: 'cnpj must have 14 characters, without punctuation',
  })
  cnpj: string;

  @IsEmail(undefined, { message: 'The field has to be a valid email address.' })
  @MaxLength(255, { message: 'Email must be at most 255 characters long' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  email: string;

  @IsNotEmpty({ message: 'The field phone is required' })
  @IsString({ message: 'Phone must be a string' })
  @MaxLength(20, { message: 'Phone must be at most 20 characters long' })
  phone: string;
}