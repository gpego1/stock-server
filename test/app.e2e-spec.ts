import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('Products (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('GET /products lists the products', async () => {
    const response = await request(app.getHttpServer()).get('/products').expect(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  it('GET /products/:id rejects an invalid id', () => {
    return request(app.getHttpServer()).get('/products/abc').expect(400);
  });

  afterEach(async () => {
    await app.close();
  });
});
