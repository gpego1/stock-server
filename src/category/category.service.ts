import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoryEntity } from './entities/category.entity.js';
import { Repository } from 'typeorm';
import { CategoryResponseDto } from './dto/category.response.dto.js';
import { CreateCategoryDto } from './dto/create.category.dto.js';
import { UpdateCategoryDto } from './dto/update.category.dto.js';
import { conflictIfInUse } from '../common/database/conflict-if-in-use.js';

@Injectable()
export class CategoryService {
  constructor(@InjectRepository(CategoryEntity) private categoryRepository: Repository<CategoryEntity>) {}

  async getAll(): Promise<CategoryResponseDto[]> {
    const listCategories = await this.categoryRepository.find();
    return listCategories.map((c) => new CategoryResponseDto(
      c.id,
      c.name,
      c.description,
    ));
  }

  async getCategoryById(id: number): Promise<CategoryResponseDto> {
    const optionalCategory = await this.categoryRepository.findOne({
      where: { id: id }
    });
    if (!optionalCategory) throw new NotFoundException({ message: 'Category not found' });
    return new CategoryResponseDto(
      optionalCategory.id,
      optionalCategory.name,
      optionalCategory.description,
    );
  }

  async getCategoryByName(name: string): Promise<CategoryResponseDto[]>  {
    const categoryList = await this.categoryRepository.find({
      where: { name: name },
    });

    if (categoryList.length > 0) {
      return categoryList.map(
        (c) => new CategoryResponseDto(c.id, c.name, c.description)
      );
    } else {
      return []
    }
  }

  async createCategory(dto: CreateCategoryDto): Promise<CategoryResponseDto> {
    const category = new CategoryEntity();

    const nameOwner = await this.categoryRepository.findOne({
      where: { name: dto.name },
    });
    if (nameOwner) throw new ConflictException({ message: 'Name already exists' });

    category.name = dto.name;
    category.description = dto.description;

    await this.categoryRepository.save(category);
    return new CategoryResponseDto(
      category.id,
      category.name,
      category.description,
    );
  }

  async updateCategory(id: number, dto: UpdateCategoryDto): Promise<CategoryResponseDto> {
    const optionalCategory = await this.categoryRepository.findOne({
      where: { id: id }
    });
    if (!optionalCategory) throw new NotFoundException({ message: 'Category not found' });

    const nameOwner = await this.categoryRepository.findOne({
      where: { name: dto.name },
    });
    if (nameOwner && nameOwner.id !== id) throw new ConflictException({ message: 'Name already exists' });

    optionalCategory.name = dto.name;
    optionalCategory.description = dto.description;
    await this.categoryRepository.save(optionalCategory);

    return new CategoryResponseDto(
      optionalCategory.id,
      optionalCategory.name,
      optionalCategory.description
    )
  }

  async deleteCategory(id: number): Promise<void> {
    const optionalCategory = await this.categoryRepository.findOne({
      where: { id: id },
    });
    if (!optionalCategory)
      throw new NotFoundException({ message: 'Category not found' });

    await conflictIfInUse(
      () => this.categoryRepository.delete(id),
      'Category has products and cannot be deleted',
    );
  }
}
