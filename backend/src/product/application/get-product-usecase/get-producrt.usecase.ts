import { Injectable } from '@nestjs/common';
import { Product } from 'src/product/domain/product';
import { ProductRepository } from 'src/product/domain/product.repository';

@Injectable()
export class GetProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(id: string): Promise<Product> {
    return await this.productRepository.findOne(id);
  }
}
