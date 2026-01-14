import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UpdateProductUseCase } from '../../../application/update-product-usecase/update-product.usecase';
import { GetProductUseCase } from 'src/product/application/get-product-usecase/get-producrt.usecase';
@ApiBearerAuth()
@ApiTags('Product')
@Controller('products')
export class GetProductController {
  constructor(private readonly getProductUseCase: GetProductUseCase) {}

  @Get('getById:id')
  @ApiOperation({
    summary: 'get product',
    description: 'This endpoint get an existing product in the system.',
  })
  run(@Param('id') id: string) {
    return this.getProductUseCase.execute(id);
  }
}
