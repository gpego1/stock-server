import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UpdateSupplierDto {
  @IsNotEmpty({ message: 'The field name is required' })
  @IsString({ message: 'Name must be a string' })
  @MaxLength(150, { message: 'Name must be at most 150 characters long' })
  name: string;

  @IsEmail(undefined, { message: 'The field has to be a valid email address.' })
  @MaxLength(255, { message: 'Email must be at most 255 characters long' })
  email: string;

  @IsNotEmpty({ message: 'The field phone is required' })
  @IsString({ message: 'Phone must be a string' })
  @MaxLength(20, { message: 'Phone must be at most 20 characters long' })
  phone: string;
}