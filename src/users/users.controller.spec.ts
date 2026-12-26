import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

describe('UsersController', () => {
  let app: INestApplication<App>;
  const service = {
    findAll: vi.fn(),
    getUserById: vi.fn(),
    createUser: vi.fn(),
    updateUser: vi.fn(),
    delete: vi.fn(),
  };
  const body = { name: 'Ana', email: 'ana@mail.com', password: '123456' };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: service }],
    }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(() => app.close());

  it('lists the records', async () => {
    service.findAll.mockResolvedValue([{ id: 1 }]);
    await request(app.getHttpServer()).get('/users').expect(200, [{ id: 1 }]);
  });

  it('passes a valid body to the service', async () => {
    service.createUser.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).post('/users').send(body).expect(201);
    expect(service.createUser).toHaveBeenCalledWith(expect.objectContaining(body));
  });

  it('rejects an invalid body', async () => {
    await request(app.getHttpServer()).post('/users').send({}).expect(400);
    expect(service.createUser).not.toHaveBeenCalled();
  });

  it('passes the id to the service as a number', async () => {
    service.getUserById.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).get('/users/1').expect(200);
    await request(app.getHttpServer()).delete('/users/1').expect(200);
    expect(service.getUserById).toHaveBeenCalledWith(1);
    expect(service.delete).toHaveBeenCalledWith(1);
  });

  it('rejects an id that is not a number', async () => {
    await request(app.getHttpServer()).get('/users/abc').expect(400);
    await request(app.getHttpServer()).put('/users/abc').send(body).expect(400);
    await request(app.getHttpServer()).delete('/users/abc').expect(400);
  });
});
