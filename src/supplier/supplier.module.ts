import { Module } from '@nestjs/common';
import { SupplierService } from './supplier.service.js';
import { SupplierController } from './supplier.controller.js';

@Module({
  providers: [SupplierService],
  controllers: [SupplierController]
})
export class SupplierModule {}
