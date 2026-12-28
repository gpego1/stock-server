import { Module } from '@nestjs/common';
import { StockMovementService } from './stock-movement.service.js';
import { StockMovementController } from './stock-movement.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StockMovementEntity } from './entities/stock-movement.entity.js';
import { ProductEntity } from '../products/entities/product.entity.js';
import { UserEntity } from '../users/entities/user.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      StockMovementEntity,
      ProductEntity,
      UserEntity
    ])],
  providers: [StockMovementService],
  controllers: [StockMovementController]
})
export class StockMovementModule {}
