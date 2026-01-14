import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class CreateOrderItemDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'UUID del producto a incluir en la orden',
    example: 'b8a3f7e5-1234-4f8e-bb45-1e9d9e40b001',
  })
  productId: string;

  @IsNumber()
  @IsPositive()
  @ApiProperty({
    description: 'Cantidad del producto en la orden',
    example: 3,
  })
  quantity: number;
}
