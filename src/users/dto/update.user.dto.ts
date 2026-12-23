import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class UpdateUserDto {
  @IsNotEmpty({ message: 'The name field is required' })
  name: string;

  @IsEmail(undefined, { message: 'Invalid email address' })
  email: string;

  @MinLength(6, {
    message: 'The password has to be at least 6 characters long',
  })
  password: string;
}