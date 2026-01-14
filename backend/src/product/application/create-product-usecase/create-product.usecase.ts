import { Injectable } from '@nestjs/common';
import { ProductRepository } from '../../domain/product.repository';
import { CreateProductDto } from './create-product.dto';

@Injectable()
export class CreateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(dto: CreateProductDto): Promise<void> {
    await this.productRepository.save({ ...dto, active: true });
  }
}
