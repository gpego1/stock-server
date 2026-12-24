import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SupplierEntity } from './entities/supplier.entity.js';
import { Repository } from 'typeorm';
import { CreateSupplierDto } from './dto/create.supplier.dto.js';
import { SupplierResponseDto } from './dto/supplier.response.dto.js';
import { UpdateSupplierDto } from './dto/update.supplier.dto.js';

@Injectable()
export class SupplierService {
  constructor(
    @InjectRepository(SupplierEntity)
    private supplierRepository: Repository<SupplierEntity>) {}

    async createSupplier(dto: CreateSupplierDto): Promise<SupplierResponseDto> {
      const optionalSupplier =
        await this.supplierRepository.findOneBy({ email: dto.email }) ||
        await this.supplierRepository.findOneBy({ cnpj: dto.cnpj })

      if (optionalSupplier) throw new BadRequestException({ message: 'Supplier already exists '});

      const newSupplier = new SupplierEntity();
      newSupplier.name = dto.name;
      newSupplier.cnpj = dto.cnpj;
      newSupplier.email = dto.email;
      newSupplier.phone = dto.phone;

      await this.supplierRepository.save(newSupplier);

      return new SupplierResponseDto(
        newSupplier.id,
        newSupplier.name,
        newSupplier.phone,
        newSupplier.cnpj,
      );
    }

    async getAllSupplier(): Promise<SupplierResponseDto[]> {
      const suppliers = await this.supplierRepository.find();
      return suppliers.map((s) =>
        new SupplierResponseDto(s.id, s.name, s.phone, s.cnpj)
      );
    }

    async getSupplierById(id: string): Promise<any> {
      const queryId = Number.parseInt(id);
      const supplier = await this.supplierRepository.findOneBy({ id: queryId });
      if (!supplier) {
        throw new NotFoundException('Supplier not found.');
      }

      return new SupplierResponseDto(
        supplier.id,
        supplier.name,
        supplier.phone,
        supplier.cnpj,
      );
    }

    async updateSupplier(id: string, dto: UpdateSupplierDto): Promise<SupplierResponseDto> {
      const queryId = Number.parseInt(id);
      const supplierUpdated = new SupplierEntity();
      supplierUpdated.name = dto.name;
      supplierUpdated.phone = dto.phone;
      supplierUpdated.email = dto.email;

      await this.supplierRepository.update(queryId, supplierUpdated);

      return new SupplierResponseDto(
        supplierUpdated.id,
        supplierUpdated.name,
        supplierUpdated.phone,
        supplierUpdated.cnpj,
      )
    }

    async deleteSupplier(id: string): Promise<any> {
      const queryId = Number.parseInt(id);
      await this.supplierRepository.delete(queryId);
    }
}
