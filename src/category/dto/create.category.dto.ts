import { IsNotEmpty } from 'class-validator';

export class CreateCategoryDto {
  @IsNotEmpty({ message: 'Category name cannot be empty.' })
  name: string;

  @IsNotEmpty({ message: 'Description cannot be empty.' })
  description: string;

  constructor(name: string, description: string) {
    this.name = name;
    this.description = description;
  }
}