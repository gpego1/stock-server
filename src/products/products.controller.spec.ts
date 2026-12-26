import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

describe('ProductsController', () => {
  let app: INestApplication<App>;
  const service = {
    listAll: vi.fn(),
    getProductById: vi.fn(),
    createProduct: vi.fn(),
    updateProduct: vi.fn(),
    deleteProduct: vi.fn(),
  };
  const body = { name: 'Teclado', price: 150, minimumStock: 5, active: true, categoryId: 1, supplierId: 1 };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [{ provide: ProductsService, useValue: service }],
    }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(() => app.close());

  it('lists the records', async () => {
    service.listAll.mockResolvedValue([{ id: 1 }]);
    await request(app.getHttpServer()).get('/products').expect(200, [{ id: 1 }]);
  });

  it('passes a valid body to the service', async () => {
    service.createProduct.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).post('/products').send(body).expect(201);
    expect(service.createProduct).toHaveBeenCalledWith(expect.objectContaining(body));
  });

  it('rejects an invalid body', async () => {
    await request(app.getHttpServer()).post('/products').send({}).expect(400);
    expect(service.createProduct).not.toHaveBeenCalled();
  });

  it('passes the id to the service as a number', async () => {
    service.getProductById.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).get('/products/1').expect(200);
    await request(app.getHttpServer()).delete('/products/1').expect(200);
    expect(service.getProductById).toHaveBeenCalledWith(1);
    expect(service.deleteProduct).toHaveBeenCalledWith(1);
  });

  it('rejects an id that is not a number', async () => {
    await request(app.getHttpServer()).get('/products/abc').expect(400);
    await request(app.getHttpServer()).put('/products/abc').send(body).expect(400);
    await request(app.getHttpServer()).delete('/products/abc').expect(400);
  });
});
