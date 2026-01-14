import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateOrderController } from './api/create-order-controller/create-order.controller';
import { OrderRepository } from '../domain/order.repository';
import { CreateOrderUseCase } from '../application/create-order-usecase/create-order.usecase';
import { OrderEntity } from './entity/order.entity';
import { TypeormPostgresOrderRepository } from './repository/typeorm-postgres-order.repository';
import { ProductModule } from 'src/product/infrastructure/product.module';
import { OrderItemEntity } from './entity/order-item.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrderEntity, OrderItemEntity]),
    ProductModule,
  ],
  controllers: [CreateOrderController],
  providers: [
    CreateOrderUseCase,
    TypeormPostgresOrderRepository,
    {
      provide: OrderRepository,
      useExisting: TypeormPostgresOrderRepository,
    },
  ],
  exports: [OrderRepository],
})
export class OrderModule {}
