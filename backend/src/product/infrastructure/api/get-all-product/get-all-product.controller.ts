import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { GetAllProductUseCase } from 'src/product/application/get-all-product-usecase/get-all-product.usecase';
@ApiBearerAuth()
@ApiTags('Product')
@Controller('products')
export class GetAllProductController {
  constructor(private readonly getAllProductUseCase: GetAllProductUseCase) {}

  @Get('filters')
  @ApiOperation({
    summary: 'get all product',
    description: 'This endpoint get an existing product in the system.',
  })
  run(@Query() paginationDto: PaginationDto) {
    return this.getAllProductUseCase.execute(paginationDto);
  }
}
