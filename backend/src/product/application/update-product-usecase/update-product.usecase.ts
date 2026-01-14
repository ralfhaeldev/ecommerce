import { Injectable } from '@nestjs/common';
import { ProductRepository } from '../../domain/product.repository';
import { UpdateProductDto } from './update-product.dto';

@Injectable()
export class UpdateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(dto: UpdateProductDto, id: string): Promise<void> {
    const product = await this.productRepository.findOne(id);

    Object.assign(product, dto);

    await this.productRepository.update(product, id);
  }
}
