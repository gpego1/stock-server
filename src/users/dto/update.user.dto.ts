import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateUserDto {
  @IsNotEmpty({ message: 'The name field is required' })
  @IsString({ message: 'Name must be a string' })
  @MaxLength(50, { message: 'Name must be at most 50 characters long' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  name: string;

  @IsEmail(undefined, { message: 'Invalid email address' })
  @MaxLength(100, { message: 'Email must be at most 100 characters long' })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  email: string;

  @MinLength(6, {
    message: 'The password has to be at least 6 characters long',
  })
  @MaxLength(72, {
    message: 'The password has to be at most 72 characters long',
  })
  @IsString({ message: 'Password must be a string' })
  password: string;
}