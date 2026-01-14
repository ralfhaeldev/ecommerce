import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  BaseEntity,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { AuthEntity } from 'src/auth/infraestructure/repositories/entities/auth.entity';

@Entity('orders')
export class OrderEntity extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  orderNumber: string;

  @Column('numeric', { precision: 10, scale: 2, default: 0 })
  total: number;

  @Column({
    type: 'varchar',
    length: 20,
    default: 'pending',
  })
  status: 'pending' | 'paid' | 'cancelled';

  @Column({ type: 'varchar', length: 100, nullable: true })
  transactionId: string;

  @Column({ type: 'uuid' })
  userId: string;
  @ManyToOne(() => AuthEntity, { eager: true })
  @JoinColumn({ name: 'userId' })
  auth: OrderEntity;
}
