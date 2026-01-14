import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateProductUseCase } from '../application/create-product-usecase/create-product.usecase';
import { ProductRepository } from '../domain/product.repository';
import { CreateProductController } from './api/create-product/create-product.controller';
import { ProductEntity } from './entity/product.entity';
import { TypeOrmPostgresProductRepository } from './repository/typeorm-postgres-product.repository';
import { UpdateProductController } from './api/update-product/update-product.controller';
import { UpdateProductUseCase } from '../application/update-product-usecase/update-product.usecase';
import { GetProductController } from './api/get-product/get-product.controller';
import { GetProductUseCase } from '../application/get-product-usecase/get-producrt.usecase';
import { GetAllProductUseCase } from '../application/get-all-product-usecase/get-all-product.usecase';
import { get } from 'http';
import { GetAllProductController } from './api/get-all-product/get-all-product.controller';
@Module({
  imports: [TypeOrmModule.forFeature([ProductEntity])],
  controllers: [
    CreateProductController,
    UpdateProductController,
    GetProductController,
    GetAllProductController,
  ],
  providers: [
    CreateProductUseCase,
    UpdateProductUseCase,
    GetProductUseCase,
    GetAllProductUseCase,
    TypeOrmPostgresProductRepository,
    {
      provide: ProductRepository,
      useExisting: TypeOrmPostgresProductRepository,
    },
  ],
  exports: [ProductRepository],
})
export class ProductModule {}
