import { Module } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { ProductsController } from './products.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from './entities/product.entity.js';
import { CategoryEntity } from '../category/entities/category.entity.js';
import { SupplierEntity } from '../supplier/entities/supplier.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([ProductEntity, CategoryEntity, SupplierEntity])],
  providers: [ProductsService],
  controllers: [ProductsController]
})
export class ProductsModule {}
