import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductEntity } from './entities/product.entity.js';
import { Repository } from 'typeorm';
import { ProductResponseDto } from './dto/product.response.dto.js';
import { CreateProductDto } from './dto/create.product.dto.js';
import { UpdateProductDto } from './dto/update.product.dto.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductEntity) private productRepository: Repository<ProductEntity>
  ) {
  }

  async listAll(): Promise<ProductResponseDto[]> {
    const productList = await this.productRepository.find();
    return productList.map((prod => new ProductResponseDto(
      prod.id,
      prod.name,
      prod.price,
      prod.minimumStock,
    )));
  }

  async getProductById(id: string): Promise<ProductResponseDto> {
    const queryId = Number.parseInt(id);
    const productOptional = await this.productRepository.findOneBy({ id: queryId });
    if (!productOptional) {
      throw new NotFoundException('Product not found');
    }
    return new ProductResponseDto(
      productOptional.id,
      productOptional.name,
      productOptional.price,
      productOptional.minimumStock,
    )
  }

  async createProduct(dto: CreateProductDto): Promise<ProductResponseDto> {
    const productEntity = new ProductEntity();
    productEntity.name = dto.name;
    productEntity.price = dto.price;
    productEntity.minimumStock = dto.minimumStock;
    productEntity.active = dto.active;
    await this.productRepository.save(productEntity);

    return new ProductResponseDto(
      productEntity.id,
      productEntity.name,
      productEntity.price,
      productEntity.minimumStock,
    )
  }

  async updateProduct(id: string, dto: UpdateProductDto): Promise<ProductResponseDto> {
    const queryId = Number.parseInt(id);
    const productEntity = new ProductEntity();
    productEntity.name = dto.name;
    productEntity.price = dto.price;
    productEntity.minimumStock = dto.minimumStock;
    productEntity.active = dto.active;
    await this.productRepository.update(queryId, productEntity);

    return new ProductResponseDto(
      productEntity.id,
      productEntity.name,
      productEntity.price,
      productEntity.minimumStock
    );
  }

  async deleteProduct(id: string): Promise<void> {
    const queryId = Number.parseInt(id);
    await this.productRepository.delete(queryId);
  }


}
