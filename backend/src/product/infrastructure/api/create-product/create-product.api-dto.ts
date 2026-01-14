import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
export class CreateProductApiDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'titulo del producto',
    example: 'Apple iPhone XR (Red, 128 GB)',
  })
  title: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'La descripción del producto',
    example:
      '128 GB ROM | 15.49 cm (6.1 inch) Display 12MP Rear Camera | 7MP Front Camera A12 Bionic Chip Processor | Gorilla Glass with high quality display',
  })
  description: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    description: 'El precio de compra del producto',
    example: 1000000,
  })
  purchasePrice: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    description: 'El precio de venta del producto',
    example: 1200000,
  })
  salePrice: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    description: 'La cantidad de producto disponible',
    example: 50,
  })
  amount: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    description: 'El stock del producto',
    example: 100,
  })
  stock: number;
}
