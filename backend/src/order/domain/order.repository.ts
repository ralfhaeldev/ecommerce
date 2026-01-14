import { ProductEntity } from 'src/product/infrastructure/entity/product.entity';
import { OrderEntity } from '../infrastructure/entity/order.entity';
import { Product } from 'src/product/domain/product';

export abstract class OrderRepository {
  abstract create(dto: CreateOrderDto): Promise<void>;
}
