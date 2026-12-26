import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { CategoryService } from './category.service.js';
import { CreateCategoryDto } from './dto/create.category.dto.js';
import { CategoryResponseDto } from './dto/category.response.dto.js';
import { UpdateCategoryDto } from './dto/update.category.dto.js';

@Controller('categories')
export class CategoryController {
  constructor(private categoryService: CategoryService) {}

  @Post()
  async createCategory(@Body() createCategoryDto: CreateCategoryDto): Promise<CategoryResponseDto> {
    return await this.categoryService.createCategory(createCategoryDto);
  }

  @Get()
  async getAllCategories(): Promise<CategoryResponseDto[]> {
    return await this.categoryService.getAll();
  }

  @Get(':id')
  async getCategoryById(@Param('id', ParseIntPipe) id:number): Promise<CategoryResponseDto> {
    return await this.categoryService.getCategoryById(id);
  }

  @Get('/name/:name')
  async getCategoresByName(@Param('name') name:string): Promise<CategoryResponseDto[]> {
    return await this.categoryService.getCategoryByName(name);
  }

  @Put(':id')
  async updateCategory(@Param('id', ParseIntPipe) id: number, @Body() updateCategoryDto: UpdateCategoryDto): Promise<CategoryResponseDto> {
    return this.categoryService.updateCategory(id, updateCategoryDto);
  }

  @Delete(':id')
  async deleteCategory(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.categoryService.deleteCategory(id);
  }
}
