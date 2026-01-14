import { OrderItemEntity } from 'src/order/infrastructure/entity/order-item.entity';
import {
  BaseEntity,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('product')
export class ProductEntity extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ type: 'varchar', nullable: false, unique: true })
  title: string;

  @Column({ type: 'varchar', nullable: false })
  description: string;

  @Column({ type: 'float', nullable: false })
  purchasePrice: number;

  @Column({ type: 'float', nullable: false })
  salePrice: number;

  @Column({ type: 'int', nullable: false })
  amount: number;

  @Column({ type: 'int', nullable: false })
  stock: number;

  @Column({ type: 'boolean', default: false })
  active: boolean;

  @OneToMany(() => OrderItemEntity, (item) => item.product)
  items: OrderItemEntity[];
}
