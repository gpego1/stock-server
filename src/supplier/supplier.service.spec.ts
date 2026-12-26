import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { supplierMock } from '../../test/mocks/entities.mock.js';
import { queryErrorMock } from '../../test/mocks/query-error.mock.js';
import { createRepositoryMock } from '../../test/mocks/repository.mock.js';
import { SupplierEntity } from './entities/supplier.entity.js';
import { SupplierService } from './supplier.service.js';

describe('SupplierService', () => {
  let service: SupplierService;
  let repository: ReturnType<typeof createRepositoryMock>;
  const dto = { name: 'Novo', email: 'novo@mail.com', phone: '1133334444' };

  beforeEach(async () => {
    repository = createRepositoryMock([
      supplierMock(),
      supplierMock({ id: 2, cnpj: '12345678000270', email: 'f2@mail.com' }),
    ]);
    const module = await Test.createTestingModule({
      providers: [
        SupplierService,
        { provide: getRepositoryToken(SupplierEntity), useValue: repository },
      ],
    }).compile();
    service = module.get(SupplierService);
  });

  it('lists the suppliers', async () => {
    const expected = {
      id: 1,
      name: 'Fornecedor',
      cnpj: '12345678000199',
      phone: '11999999999',
      email: 'f1@mail.com',
    };
    const suppliers = await service.getAllSupplier();
    expect(suppliers).toHaveLength(2);
    expect(suppliers[0]).toEqual(expected);
    expect(await service.getSupplierById(1)).toEqual(expected);
  });

  it('creates a supplier', async () => {
    const created = await service.createSupplier({ ...dto, cnpj: '99999999000199' });
    expect(created).toEqual({ id: 99, ...dto, cnpj: '99999999000199' });
  });

  it('rejects a repeated cnpj or email on creation', async () => {
    await expect(service.createSupplier({ ...dto, cnpj: '12345678000199' })).rejects.toThrow(BadRequestException);
    await expect(
      service.createSupplier({ ...dto, cnpj: '99999999000199', email: 'f1@mail.com' }),
    ).rejects.toThrow(BadRequestException);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('updates a supplier, which can keep its own email', async () => {
    const updated = await service.updateSupplier(1, { ...dto, email: 'f1@mail.com' });
    expect(updated).toEqual({ id: 1, ...dto, email: 'f1@mail.com', cnpj: '12345678000199' });
    expect(repository.save).toHaveBeenCalledWith(expect.objectContaining({ id: 1, name: 'Novo' }));
  });

  it('rejects the email of another supplier on update', async () => {
    await expect(service.updateSupplier(1, { ...dto, email: 'f2@mail.com' })).rejects.toThrow(BadRequestException);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('deletes a supplier', async () => {
    await service.deleteSupplier(1);
    expect(repository.delete).toHaveBeenCalledWith(1);
  });

  it('throws 409 when the record is in use', async () => {
    repository.delete.mockRejectedValue(queryErrorMock('23001'));
    await expect(service.deleteSupplier(1)).rejects.toThrow(ConflictException);
  });

  it('throws 404 for a missing supplier', async () => {
    await expect(service.getSupplierById(999)).rejects.toThrow(NotFoundException);
    await expect(service.updateSupplier(999, dto)).rejects.toThrow(NotFoundException);
    await expect(service.deleteSupplier(999)).rejects.toThrow(NotFoundException);
  });
});
