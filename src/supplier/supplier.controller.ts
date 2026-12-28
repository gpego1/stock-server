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
import { SupplierService } from './supplier.service.js';
import { CreateSupplierDto } from './dto/create.supplier.dto.js';
import { SupplierResponseDto } from './dto/supplier.response.dto.js';
import { UpdateSupplierDto } from './dto/update.supplier.dto.js';

@Controller('suppliers')
export class SupplierController {
  constructor(private readonly supplierService: SupplierService) {}

  @Post()
  async createSupplier(@Body() dto: CreateSupplierDto ): Promise<SupplierResponseDto> {
    return await this.supplierService.createSupplier(dto);
  }

  @Get()
  async getAllSuppliers(): Promise<SupplierResponseDto[]> {
    return await this.supplierService.getAllSupplier();
  }

  @Get(':id')
  async getSupplierById(@Param('id', ParseIdPipe) id: number): Promise<SupplierResponseDto> {
    return await this.supplierService.getSupplierById(id);
  }

  @Put(':id')
  async updateSupplier(
    @Param('id', ParseIdPipe) id: number,
    @Body() dto: UpdateSupplierDto): Promise<SupplierResponseDto> {
      return await this.supplierService.updateSupplier(id, dto);
  }

  @Delete(':id')
  async deleteSupplier(@Param('id', ParseIdPipe) id: number): Promise<void> {
    await this.supplierService.deleteSupplier(id);
  }
}
