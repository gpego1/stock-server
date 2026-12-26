import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { CategoryController } from './category.controller.js';
import { CategoryService } from './category.service.js';

describe('CategoryController', () => {
  let app: INestApplication<App>;
  const service = {
    getAll: vi.fn(),
    getCategoryById: vi.fn(),
    createCategory: vi.fn(),
    updateCategory: vi.fn(),
    deleteCategory: vi.fn(),
  };
  const body = { name: 'Periféricos', description: 'Acessórios' };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module = await Test.createTestingModule({
      controllers: [CategoryController],
      providers: [{ provide: CategoryService, useValue: service }],
    }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(() => app.close());

  it('lists the records', async () => {
    service.getAll.mockResolvedValue([{ id: 1 }]);
    await request(app.getHttpServer()).get('/categories').expect(200, [{ id: 1 }]);
  });

  it('passes a valid body to the service', async () => {
    service.createCategory.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).post('/categories').send(body).expect(201);
    expect(service.createCategory).toHaveBeenCalledWith(expect.objectContaining(body));
  });

  it('rejects an invalid body', async () => {
    await request(app.getHttpServer()).post('/categories').send({}).expect(400);
    expect(service.createCategory).not.toHaveBeenCalled();
  });

  it('passes the id to the service as a number', async () => {
    service.getCategoryById.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).get('/categories/1').expect(200);
    await request(app.getHttpServer()).delete('/categories/1').expect(200);
    expect(service.getCategoryById).toHaveBeenCalledWith(1);
    expect(service.deleteCategory).toHaveBeenCalledWith(1);
  });

  it('rejects an id that is not a number', async () => {
    await request(app.getHttpServer()).get('/categories/abc').expect(400);
    await request(app.getHttpServer()).put('/categories/abc').send(body).expect(400);
    await request(app.getHttpServer()).delete('/categories/abc').expect(400);
  });
});
