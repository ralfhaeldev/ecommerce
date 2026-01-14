import { DataSource } from 'typeorm';
import { OrderEntity } from '../entity/order.entity';
import { OrderRepository } from 'src/order/domain/order.repository';
import { Injectable } from '@nestjs/common';
import { ProductEntity } from 'src/product/infrastructure/entity/product.entity';
import { OrderItemEntity } from '../entity/order-item.entity';
import { Product } from 'src/product/domain/product';

@Injectable()
export class TypeormPostgresOrderRepository extends OrderRepository {
  constructor(private readonly dataSource: DataSource) {
    super();
  }
  async create(dto: CreateOrderDto): Promise<void> {
    await this.dataSource.transaction(async (manager) => {
      const order = manager.create(OrderEntity, {
        orderNumber: `ORD-${Date.now()}`,
        total: 0,
        status: 'pending',
        transactionId: dto.transactionId,
        userId: dto.userId,
      });
      await manager.save(order);

      let total = 0;

      for (const item of dto.items) {
        const product = await manager.findOne(ProductEntity, {
          where: { id: item.productId },
        });
        if (!product) continue;

        product.stock -= item.quantity;
        await manager.save(product);

        const subtotal = product.salePrice * item.quantity;
        total += subtotal;

        const orderItem = manager.create(OrderItemEntity, {
          order,
          product: { id: product.id } as any,
          quantity: item.quantity,
          unitPrice: product.salePrice,
          subtotal,
        });

        await manager.save(orderItem);
      }

      order.total = total;
      await manager.save(order);
    });
  }
}
