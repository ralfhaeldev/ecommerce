import { Injectable } from '@nestjs/common';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { ResponseData } from 'src/common/interfaces/response-data.interface';
import { Product } from 'src/product/domain/product';
import { ProductRepository } from 'src/product/domain/product.repository';

@Injectable()
export class GetAllProductUseCase {
  constructor(private readonly productrepository: ProductRepository) {}

  async execute(filter: PaginationDto): Promise<ResponseData<Product>> {
    return await this.productrepository.findAll(filter);
  }
}
