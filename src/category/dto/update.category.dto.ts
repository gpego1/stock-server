import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateCategoryDto {
  @IsNotEmpty({ message: 'Category name cannot be empty.' })
  @IsString({ message: 'Name must be a string' })
  @MaxLength(100, { message: 'Name must be at most 100 characters long' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  name: string;

  @IsNotEmpty({ message: 'Description cannot be empty.' })
  @IsString({ message: 'Description must be a string' })
  description: string;

  constructor(name: string, description: string) {
    this.name = name;
    this.description = description;
  }
}