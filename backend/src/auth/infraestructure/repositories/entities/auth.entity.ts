import { Exclude } from 'class-transformer';
import { IsEmail } from 'class-validator';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('auths')
export class AuthEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  fullName: string;

  @IsEmail()
  @Column({ unique: true })
  email: string;

  @Exclude()
  @Column('text', { select: false })
  password: string;

  @Column('bool', { default: true })
  isActive: boolean;
}
