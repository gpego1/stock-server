import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SupplierEntity } from './entities/supplier.entity.js';
import { Repository } from 'typeorm';
import { CreateSupplierDto } from './dto/create.supplier.dto.js';
import { SupplierResponseDto } from './dto/supplier.response.dto.js';
import { UpdateSupplierDto } from './dto/update.supplier.dto.js';
import { conflictIfInUse } from '../common/database/conflict-if-in-use.js';

@Injectable()
export class SupplierService {
  constructor(
    @InjectRepository(SupplierEntity) private supplierRepository: Repository<SupplierEntity>,
    ) {}

    async createSupplier(dto: CreateSupplierDto): Promise<SupplierResponseDto> {
      const optionalSupplier =
        await this.supplierRepository.findOneBy({ email: dto.email }) ||
        await this.supplierRepository.findOneBy({ cnpj: dto.cnpj })

      if (optionalSupplier) throw new BadRequestException({ message: 'Supplier already exists '});

      const newSupplier = new SupplierEntity();
      newSupplier.name = dto.name;
      newSupplier.cnpj = dto.cnpj;
      newSupplier.email = dto.email.toLowerCase();
      newSupplier.phone = dto.phone;

      await this.supplierRepository.save(newSupplier);

      return new SupplierResponseDto(
        newSupplier.id,
        newSupplier.name,
        newSupplier.cnpj,
        newSupplier.phone,
        newSupplier.email,
      );
    }

    async getAllSupplier(): Promise<SupplierResponseDto[]> {
      const suppliers = await this.supplierRepository.find();
      return suppliers.map((s) =>
        new SupplierResponseDto(s.id, s.name, s.cnpj, s.phone, s.email)
      );
    }

    async getSupplierById(id: number): Promise<SupplierResponseDto> {
      const supplier = await this.supplierRepository.findOneBy({ id: id });
      if (!supplier) {
        throw new NotFoundException('Supplier not found.');
      }

      return new SupplierResponseDto(
        supplier.id,
        supplier.name,
        supplier.cnpj,
        supplier.phone,
        supplier.email,
      );
    }

    async updateSupplier(id: number, dto: UpdateSupplierDto): Promise<SupplierResponseDto> {
      const optionalSupplier = await this.supplierRepository.findOne({
        where: { id: id },
      });
      if (!optionalSupplier) throw new NotFoundException('Supplier not found.');

      const emailOwner = await this.supplierRepository.findOne({
        where: { email: dto.email }
      });

      if (emailOwner && emailOwner.id !== optionalSupplier.id) {
        throw new BadRequestException({ message: 'Another supplier was already registered in this email.' });
      }

      optionalSupplier.name = dto.name;
      optionalSupplier.email = dto.email.toLowerCase();
      optionalSupplier.phone = dto.phone;

      await this.supplierRepository.save(optionalSupplier);

      return new SupplierResponseDto(
        optionalSupplier.id,
        optionalSupplier.name,
        optionalSupplier.cnpj,
        optionalSupplier.phone,
        optionalSupplier.email,
      )
    }

    async deleteSupplier(id: number): Promise<void> {
      const optionalSupplier = await this.supplierRepository.findOne({
        where: { id: id }
      });
      if (!optionalSupplier) throw new NotFoundException('Supplier not found.');

      await conflictIfInUse(
        () => this.supplierRepository.delete(id),
        'Supplier has products and cannot be deleted',
      );
    }
}
