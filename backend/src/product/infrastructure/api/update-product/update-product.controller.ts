import { Body, Controller, Param, ParseUUIDPipe, Patch } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UpdateProductUseCase } from '../../../application/update-product-usecase/update-product.usecase';
import { UpdateProductApiDto } from './update-product.api-dto';

@ApiBearerAuth()
@ApiTags('Product')
@Controller('products')
export class UpdateProductController {
  constructor(private readonly updateProductUseCase: UpdateProductUseCase) {}

  @Patch(':id')
  @ApiOperation({
    summary: 'Update a product',
    description:
      'This endpoint allows you to update an existing product in the system.',
  })
  async run(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateProductApiDto: UpdateProductApiDto,
  ) {
    await this.updateProductUseCase.execute(updateProductApiDto, id);
  }
}
