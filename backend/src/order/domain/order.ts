import { OrderItemEntity } from '../infrastructure/entity/order-item.entity';
import { IOrderItem } from './order-item';

export interface IOrder {
  id?: string;
  orderNumber: string;
  total: number;
  status: 'pending' | 'paid' | 'cancelled';
  userId: string;
}
