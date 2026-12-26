import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { SupplierController } from './supplier.controller.js';
import { SupplierService } from './supplier.service.js';

describe('SupplierController', () => {
  let app: INestApplication<App>;
  const service = {
    getAllSupplier: vi.fn(),
    getSupplierById: vi.fn(),
    createSupplier: vi.fn(),
    updateSupplier: vi.fn(),
    deleteSupplier: vi.fn(),
  };
  const body = { name: 'Fornecedor', cnpj: '12345678000199', email: 'f1@mail.com', phone: '11999999999' };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module = await Test.createTestingModule({
      controllers: [SupplierController],
      providers: [{ provide: SupplierService, useValue: service }],
    }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(() => app.close());

  it('lists the records', async () => {
    service.getAllSupplier.mockResolvedValue([{ id: 1 }]);
    await request(app.getHttpServer()).get('/suppliers').expect(200, [{ id: 1 }]);
  });

  it('passes a valid body to the service', async () => {
    service.createSupplier.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).post('/suppliers').send(body).expect(201);
    expect(service.createSupplier).toHaveBeenCalledWith(expect.objectContaining(body));
  });

  it('rejects an invalid body', async () => {
    await request(app.getHttpServer()).post('/suppliers').send({}).expect(400);
    expect(service.createSupplier).not.toHaveBeenCalled();
  });

  it('passes the id to the service as a number', async () => {
    service.getSupplierById.mockResolvedValue({ id: 1 });
    await request(app.getHttpServer()).get('/suppliers/1').expect(200);
    await request(app.getHttpServer()).delete('/suppliers/1').expect(200);
    expect(service.getSupplierById).toHaveBeenCalledWith(1);
    expect(service.deleteSupplier).toHaveBeenCalledWith(1);
  });

  it('rejects an id that is not a number', async () => {
    await request(app.getHttpServer()).get('/suppliers/abc').expect(400);
    await request(app.getHttpServer()).put('/suppliers/abc').send(body).expect(400);
    await request(app.getHttpServer()).delete('/suppliers/abc').expect(400);
  });
});
