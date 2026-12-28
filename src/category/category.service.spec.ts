import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { categoryMock } from '../../test/mocks/entities.mock.js';
import { queryErrorMock } from '../../test/mocks/query-error.mock.js';
import { createRepositoryMock } from '../../test/mocks/repository.mock.js';
import { CategoryService } from './category.service.js';
import { CategoryEntity } from './entities/category.entity.js';

describe('CategoryService', () => {
  let service: CategoryService;
  let repository: ReturnType<typeof createRepositoryMock>;
  const dto = { name: 'Novo', description: 'Nova descrição' };

  beforeEach(async () => {
    repository = createRepositoryMock([categoryMock(), categoryMock({ id: 2, name: 'Monitores' })]);
    const module = await Test.createTestingModule({
      providers: [
        CategoryService,
        { provide: getRepositoryToken(CategoryEntity), useValue: repository },
      ],
    }).compile();
    service = module.get(CategoryService);
  });

  it('lists the categories', async () => {
    expect(await service.getAll()).toEqual([
      { id: 1, name: 'Periféricos', description: 'Acessórios' },
      { id: 2, name: 'Monitores', description: 'Acessórios' },
    ]);
  });

  it('creates a category', async () => {
    expect(await service.createCategory(dto)).toEqual({ id: 99, ...dto });
  });

  it('updates the existing category instead of creating another', async () => {
    const updated = await service.updateCategory(1, { ...dto });
    expect(repository.save).toHaveBeenCalledWith(expect.objectContaining({ id: 1, ...dto }));
    expect(updated).toEqual({ id: 1, ...dto });
  });

  it('throws 409 when creating a category with a name already in use', async () => {
    await expect(service.createCategory({ ...dto, name: 'Periféricos' })).rejects.toThrow(ConflictException);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('updates the description while keeping the same name', async () => {
    const sameName = { name: 'Periféricos', description: 'Nova descrição' };
    expect(await service.updateCategory(1, sameName)).toEqual({ id: 1, ...sameName });
    expect(repository.save).toHaveBeenCalledWith(expect.objectContaining({ id: 1, ...sameName }));
  });

  it('throws 409 when updating to a name used by another category', async () => {
    await expect(service.updateCategory(2, { ...dto, name: 'Periféricos' })).rejects.toThrow(ConflictException);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('deletes a category', async () => {
    await service.deleteCategory(1);
    expect(repository.delete).toHaveBeenCalledWith(1);
  });

  it('throws 409 when the record is in use', async () => {
    repository.delete.mockRejectedValue(queryErrorMock('23001'));
    await expect(service.deleteCategory(1)).rejects.toThrow(ConflictException);
  });

  it('throws 404 for a missing category', async () => {
    await expect(service.getCategoryById(999)).rejects.toThrow(NotFoundException);
    await expect(service.updateCategory(999, dto)).rejects.toThrow(NotFoundException);
    await expect(service.deleteCategory(999)).rejects.toThrow(NotFoundException);
    expect(repository.save).not.toHaveBeenCalled();
    expect(repository.delete).not.toHaveBeenCalled();
  });
});
