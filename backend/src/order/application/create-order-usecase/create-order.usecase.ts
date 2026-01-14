import { Injectable } from '@nestjs/common';
import { GlobalNotFoundException } from 'src/common/exceptions/notFoundException';
import { InvalidStockException } from 'src/order/domain/exception/invalid-stock-exception';
import { OrderRepository } from 'src/order/domain/order.repository';
import { ProductRepository } from 'src/product/domain/product.repository';

@Injectable()
export class CreateOrderUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(dto: CreateOrderDto): Promise<void> {
    const productIds = dto.items.map((i) => i.productId);
    const products = await this.productRepository.findByIds(productIds);

    for (const item of dto.items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product)
        throw new GlobalNotFoundException(
          `Producto ${item.productId} no encontrado`,
        );
      if (product.stock < item.quantity)
        throw new InvalidStockException(
          `Stock insuficiente para ${product.title}`,
        );
    }

    await this.orderRepository.create(dto);
  }
}
