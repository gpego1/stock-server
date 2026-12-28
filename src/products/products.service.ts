import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductEntity } from './entities/product.entity.js';
import { Repository } from 'typeorm';
import { ProductResponseDto } from './dto/product.response.dto.js';
import { CreateProductDto } from './dto/create.product.dto.js';
import { UpdateProductDto } from './dto/update.product.dto.js';
import { CategoryEntity } from '../category/entities/category.entity.js';
import { SupplierEntity } from '../supplier/entities/supplier.entity.js';
import { v4 as uuid } from 'uuid';
import { conflictIfInUse } from '../common/database/conflict-if-in-use.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductEntity) private productRepository: Repository<ProductEntity>,
    @InjectRepository(CategoryEntity) private categoryRepository: Repository<CategoryEntity>,
    @InjectRepository(SupplierEntity) private supplierRepository: Repository<SupplierEntity>,
  ) {
  }

  async listAll(): Promise<ProductResponseDto[]> {
    const productList = await this.productRepository.find({
      relations: {
        category: true,
        supplier: true,
      }
    });

    return productList.map((prod => new ProductResponseDto(
      prod.id,
      prod.code,
      prod.name,
      Number(prod.price),
      prod.minimumStock,
      prod.active,
      prod.category.name,
      prod.supplier,
    )));
  }

  async getProductById(id: number): Promise<ProductResponseDto> {
    const productOptional = await this.productRepository.findOne({
      where: {
        id: id
      },
      relations: {
        category: true,
        supplier: true,
      },
    });

    if (!productOptional) {
      throw new NotFoundException('Product not found');
    }

    return new ProductResponseDto(
      productOptional.id,
      productOptional.code,
      productOptional.name,
      Number(productOptional.price),
      productOptional.minimumStock,
      productOptional.active,
      productOptional.category.name,
      productOptional.supplier,
    );
  }

  async createProduct(dto: CreateProductDto): Promise<ProductResponseDto> {
    const category = await this.categoryRepository.findOneBy({ id: dto.categoryId });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    const supplier = await this.supplierRepository.findOneBy({ id: dto.supplierId });

    if (!supplier) {
      throw new NotFoundException('Supplier not found');
    }

    const productEntity = new ProductEntity();
    productEntity.code = uuid();
    productEntity.name = dto.name;
    productEntity.price = dto.price;
    productEntity.minimumStock = dto.minimumStock;
    productEntity.active = dto.active;
    productEntity.category = category;
    productEntity.supplier = supplier;

    await this.productRepository.save(productEntity);

    return new ProductResponseDto(
      productEntity.id,
      productEntity.code,
      productEntity.name,
      Number(productEntity.price),
      productEntity.minimumStock,
      productEntity.active,
      productEntity.category.name,
      productEntity.supplier,
    )
  }

  async updateProduct(id: number, dto: UpdateProductDto): Promise<ProductResponseDto> {
    const optionalProduct = await this.productRepository.findOne({
      where: {id: id },
    });

    if (!optionalProduct) throw new NotFoundException('Product not found');

    const category = await this.categoryRepository.findOneBy({ id: dto.categoryId });
    if (!category) throw new NotFoundException('Category not found');

    const supplier = await this.supplierRepository.findOneBy({ id: dto.supplierId });
    if (!supplier) throw new NotFoundException('Supplier not found');

    optionalProduct.name = dto.name;
    optionalProduct.price = dto.price;
    optionalProduct.minimumStock = dto.minimumStock;
    optionalProduct.active = dto.active;
    optionalProduct.category = category;
    optionalProduct.supplier = supplier;
    await this.productRepository.save(optionalProduct);

    return new ProductResponseDto(
      optionalProduct.id,
      optionalProduct.code,
      optionalProduct.name,
      Number(optionalProduct.price),
      optionalProduct.minimumStock,
      optionalProduct.active,
      optionalProduct.category.name,
      optionalProduct.supplier,
    );
  }

  async deleteProduct(id: number): Promise<void> {
    const product = await this.productRepository.findOne({ where: { id: id } });
    if (!product) throw new NotFoundException('Product not found');

    await conflictIfInUse(
      () => this.productRepository.delete(id),
      'Product has stock movements and cannot be deleted. Mark it as inactive instead',
    );
  }
}
