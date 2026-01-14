import {
  BadRequestException,
  Body,
  Controller,
  NotFoundException,
  Post,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateOrderUseCase } from 'src/order/application/create-order-usecase/create-order.usecase';
import { CreateOrderApiDto } from './create-order.controller.dto';
import { InvalidStockException } from 'src/order/domain/exception/invalid-stock-exception';
import { GlobalNotFoundException } from '../../../../common/exceptions/notFoundException';

@ApiBearerAuth()
@ApiTags('Order')
@Controller('orders')
export class CreateOrderController {
  constructor(private readonly createOrderUseCase: CreateOrderUseCase) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva orden' })
  @ApiResponse({ status: 201, description: 'Orden creada correctamente' })
  async run(@Body() dto: CreateOrderApiDto) {
    try {
      return await this.createOrderUseCase.execute(dto);
    } catch (error) {
      console.log(error);
      if (error instanceof InvalidStockException) {
        throw new BadRequestException(error.message);
      }

      if (error instanceof GlobalNotFoundException) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
