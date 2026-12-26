import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { userMock } from '../../test/mocks/entities.mock.js';
import { queryErrorMock } from '../../test/mocks/query-error.mock.js';
import { createRepositoryMock } from '../../test/mocks/repository.mock.js';
import { UserEntity } from './entities/user.entity.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;
  let repository: ReturnType<typeof createRepositoryMock>;
  const dto = { name: 'Bia', email: 'bia@mail.com', password: '123456' };

  const savedPassword = () => (repository.save.mock.calls[0][0] as UserEntity).password;

  beforeEach(async () => {
    repository = createRepositoryMock([userMock(), userMock({ id: 2, email: 'leo@mail.com' })]);
    const module = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(UserEntity), useValue: repository },
      ],
    }).compile();
    service = module.get(UsersService);
  });

  it('lists the users without the password', async () => {
    const users = await service.findAll();
    expect(users).toHaveLength(2);
    expect(users[0]).toEqual({ id: 1, name: 'Ana', email: 'ana@mail.com' });
  });

  it('creates a user with a hashed password', async () => {
    expect(await service.createUser(dto)).toEqual({ id: 99, name: 'Bia', email: 'bia@mail.com' });
    expect(await bcrypt.compare('123456', savedPassword())).toBe(true);
  });

  it('rejects a repeated email on creation', async () => {
    await expect(service.createUser({ ...dto, email: 'ana@mail.com' })).rejects.toThrow(BadRequestException);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('updates a user, which can keep its own email, and hashes the password', async () => {
    const updated = await service.updateUser(1, { ...dto, email: 'ana@mail.com' });
    expect(updated).toEqual({ id: 1, name: 'Bia', email: 'ana@mail.com' });
    expect(await bcrypt.compare('123456', savedPassword())).toBe(true);
  });

  it('rejects the email of another user on update', async () => {
    await expect(service.updateUser(1, { ...dto, email: 'leo@mail.com' })).rejects.toThrow(BadRequestException);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('deletes a user', async () => {
    await service.delete(1);
    expect(repository.delete).toHaveBeenCalledWith(1);
  });

  it('throws 409 when the record is in use', async () => {
    repository.delete.mockRejectedValue(queryErrorMock('23001'));
    await expect(service.delete(1)).rejects.toThrow(ConflictException);
  });

  it('throws 404 for a missing user', async () => {
    await expect(service.getUserById(999)).rejects.toThrow(NotFoundException);
    await expect(service.updateUser(999, dto)).rejects.toThrow(NotFoundException);
    await expect(service.delete(999)).rejects.toThrow(NotFoundException);
  });
});
