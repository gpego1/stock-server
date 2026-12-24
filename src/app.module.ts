import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DbConfigService } from './config/db.config.service.js';
import { ProductsModule } from './products/products.module.js';
import { CategoryModule } from './category/category.module.js';
import { SupplierModule } from './supplier/supplier.module.js';

@Module({
  imports: [
    UsersModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      useClass: DbConfigService,
      inject: [DbConfigService]
    }),
    ProductsModule,
    CategoryModule,
    SupplierModule,
  ],
  controllers: [],
  providers: [DbConfigService],
})
export class AppModule {}
