import { Body, Controller, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateProductUseCase } from '../../../application/create-product-usecase/create-product.usecase';
import { CreateProductApiDto } from './create-product.api-dto';

@ApiBearerAuth()
@ApiTags('Product')
@Controller('products')
export class CreateProductController {
  constructor(private readonly createProductUseCase: CreateProductUseCase) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new product',
    description:
      'This endpoint allows you to create a new product in the system.',
  })
  async run(@Body() createProductApiDto: CreateProductApiDto) {
    await this.createProductUseCase.execute(createProductApiDto);
  }
}
