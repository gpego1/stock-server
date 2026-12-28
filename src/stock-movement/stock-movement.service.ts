import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { StockMovementEntity } from './entities/stock-movement.entity.js';
import { CreateStockMovementDto } from './dto/create.stock-movement.dto.js';
import { StockMovementResponseDto } from './dto/stock-movement.response.dto.js';
import { ProductEntity } from '../products/entities/product.entity.js';
import { MovementType } from '../enums/movement.type.enum.js';
import { UserEntity } from '../users/entities/user.entity.js';

@Injectable()
export class StockMovementService {
  constructor(
    @InjectRepository(StockMovementEntity) private stockMovementRepository: Repository<StockMovementEntity>,
    private dataSource: DataSource,
  ) {}

  async create(dto: CreateStockMovementDto): Promise<StockMovementResponseDto> {
    return this.dataSource.transaction(async (manager) => {
      const user = await manager.findOne(UserEntity, {
        where: { id: dto.userId },
      });
      if (!user) throw new NotFoundException('User does not exist');

      // Locks the product so concurrent movements cannot read the same stock
      const product = await manager.findOne(ProductEntity, {
        where: { id: dto.productId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!product) throw new NotFoundException('Product does not exist');

      if (!product.active && dto.type === MovementType.IN) {
        throw new ConflictException('The product is not active');
      }

      if (dto.type === MovementType.OUT) {
        const [row] = await manager.query(
          'SELECT current_stock FROM product_stock WHERE product_id = $1',
          [product.id],
        );
        if (Number(row.current_stock) < dto.quantity) throw new ConflictException('Insufficient stock');
      }

      const stockMovement = new StockMovementEntity();
      stockMovement.user = user;
      stockMovement.product = product;
      stockMovement.type = dto.type;
      stockMovement.quantity = dto.quantity;
      stockMovement.note = dto.note ?? null;
      await manager.save(stockMovement);

      return StockMovementResponseDto.from(stockMovement);
    });
  }

  async getStockMovementById(id: number): Promise<StockMovementResponseDto> {
    const stockMovement = await this.stockMovementRepository.findOne({
      where: { id: id },
      relations: {
        product: true,
        user:  true
      }
    });
    if (!stockMovement) throw new NotFoundException('Stock Movement does not exist');

    return StockMovementResponseDto.from(stockMovement);
  }

}
