import { IOrderItem } from './order-item';

export abstract class OrderItemRepository {
  abstract create(orderItem: IOrderItem): Promise<IOrderItem>;
}
