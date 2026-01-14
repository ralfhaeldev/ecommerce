import { InjectRepository } from '@nestjs/typeorm';
import { OrderItemRepository } from 'src/order/domain/order-item.repository';
import { OrderItemEntity } from '../entity/order-item.entity';
import { IOrderItem } from 'src/order/domain/order-item';
import { Repository } from 'typeorm';

export class TypeormPostgresOrderItemRepository implements OrderItemRepository {
  constructor(
    @InjectRepository(OrderItemEntity)
    private readonly repository: Repository<OrderItemEntity>,
  ) {}
  async create(orderItem: IOrderItem): Promise<IOrderItem> {
    const entity = await this.repository.create({
      orderId: orderItem.orderId,
      productId: orderItem.productId,
      quantity: orderItem.quantity,
      unitPrice: orderItem.unitPrice,
      subtotal: orderItem.subtotal,
    });
    const newOrderItem = await this.repository.save(entity);
    return {
      id: newOrderItem.id,
      orderId: newOrderItem.orderId,
      productId: newOrderItem.productId,
      quantity: newOrderItem.quantity,
      unitPrice: newOrderItem.unitPrice,
      subtotal: newOrderItem.subtotal,
    };
  }
}
