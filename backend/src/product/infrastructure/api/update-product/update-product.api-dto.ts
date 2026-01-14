import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateProductApiDto } from '../create-product/create-product.api-dto';
export class UpdateProductApiDto extends PartialType(CreateProductApiDto) {}
