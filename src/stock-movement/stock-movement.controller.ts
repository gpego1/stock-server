import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { StockMovementService } from './stock-movement.service.js';
import { CreateStockMovementDto } from './dto/create.stock-movement.dto.js';
import { ParseIdPipe } from '../common/pipes/parse-id.pipe.js';
import { StockMovementResponseDto } from './dto/stock-movement.response.dto.js';

@Controller('stock-movements')
export class StockMovementController {
  constructor(private readonly stockMovementService: StockMovementService) {}

  @Post()
  async createStockMovement(
    @Body() dto: CreateStockMovementDto,
  ): Promise<StockMovementResponseDto> {
    return await this.stockMovementService.create(dto);
  }

  @Get(':id')
  async getStockMovementById(
    @Param('id', ParseIdPipe) id: number,
  ): Promise<StockMovementResponseDto> {
    return await this.stockMovementService.getStockMovementById(id);
  }
}
