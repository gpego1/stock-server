import { Module } from '@nestjs/common';
import { StockMovementService } from './stock-movement.service.js';

@Module({
  providers: [StockMovementService]
})
export class StockMovementModule {}
