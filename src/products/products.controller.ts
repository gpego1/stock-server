import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ParseIdPipe } from '../common/pipes/parse-id.pipe.js';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create.product.dto.js';
import { ProductResponseDto } from './dto/product.response.dto.js';
import { UpdateProductDto } from './dto/update.product.dto.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productService: ProductsService) {}

  @Post()
  async createProduct(@Body() dto: CreateProductDto): Promise<ProductResponseDto> {
    return await this.productService.createProduct(dto);
  }

  @Get()
  async getAll(): Promise<ProductResponseDto[]> {
    return await this.productService.listAll();
  }

  @Get(':id')
  async getProductById(@Param('id', ParseIdPipe) id: number): Promise<ProductResponseDto> {
    return await this.productService.getProductById(id);
  }

  @Put(':id')
  async updateProduct(
    @Param('id', ParseIdPipe) id: number,
    @Body() dto: UpdateProductDto): Promise<ProductResponseDto> {
    return await this.productService.updateProduct(id, dto);
  }

  @Delete(':id')
  async deleteProduct(@Param('id', ParseIdPipe) id: number): Promise<void> {
    await this.productService.deleteProduct(id);
  }

}
