import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoryEntity } from './entities/category.entity.js';
import { Repository, UpdateResult } from 'typeorm';
import { CategoryResponseDto } from './dto/category.response.dto.js';
import { CreateCategoryDto } from './dto/create.category.dto.js';
import { UpdateCategoryDto } from './dto/update.category.dto.js';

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

  async createCategory(dto: CreateCategoryDto): Promise<CategoryResponseDto> {
    const category = new CategoryEntity();
    category.name = dto.name;
    category.description = dto.description;

    await this.categoryRepository.save(category);
    return new CategoryResponseDto(
      category.id,
      category.name,
      category.description,
    );
  }

  async updateCategory(id: string, dto: UpdateCategoryDto): Promise<UpdateResult> {
    const queryId = Number.parseInt(id);
    const category: CategoryEntity = new CategoryEntity();
    category.name = dto.name;
    category.description = dto.description;
    return await this.categoryRepository.update(queryId, category);
  }

  async deleteCategory(id: string): Promise<void> {
    await this.categoryRepository.delete(id);
  }
}
