import { ProductEntity } from 'src/product/infrastructure/entity/product.entity';
import { OrderEntity } from '../infrastructure/entity/order.entity';
import { IOrder } from './order';
import { Product } from 'src/product/domain/product';

export interface IOrderItem {
  id?: string;
  orderId: string;
  order?: IOrder;
  productId: string;
  product?: Product;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}
