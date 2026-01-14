import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsString,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateOrderItemDto } from './create-order.item.dto';

export class CreateOrderApiDto {
  @IsArray()
  @ArrayMinSize(1, { message: 'Debe incluir al menos un producto en la orden' })
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  @ApiProperty({
    description: 'Lista de productos incluidos en la orden',
    type: [CreateOrderItemDto],
  })
  items: CreateOrderItemDto[];

  @IsString()
  @ApiProperty({
    description: 'Indica el metodo de pago implementado para la orden',
    type: 'string',
    enum: ['CREDIT_CARD', 'DEBIT_CARD'],
  })
  paymentMethod: 'CREDIT_CARD' | 'DEBIT_CARD';

  @IsString()
  @ApiProperty({
    description: 'transactionId del pago realizado',
    type: 'string',
  })
  transactionId: string;

  @IsString()
  @ApiProperty({
    description: 'id del usuario uuid',
    type: 'string',
    example: '128e380e-4a9b-4c4b-95c0-2b57cb231e83',
  })
  userId: string;
}
