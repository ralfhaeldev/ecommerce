import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  JoinColumn,
} from 'typeorm';
import { ProductEntity } from '../../../product/infrastructure/entity/product.entity';
import { OrderEntity } from 'src/order/infrastructure/entity/order.entity';

@Entity('order_items')
export class OrderItemEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  orderId: string;
  @ManyToOne(() => OrderEntity, { eager: true })
  @JoinColumn({ name: 'orderId' })
  order: OrderEntity;

  @Column({ type: 'uuid' })
  productId: string;
  @ManyToOne(() => ProductEntity, {
    eager: true,
  })
  @JoinColumn({ name: 'productId' })
  product: ProductEntity;

  @Column('int')
  quantity: number;

  @Column('numeric', { precision: 10, scale: 2 })
  unitPrice: number;

  @Column('numeric', { precision: 10, scale: 2 })
  subtotal: number;
}
