import { PaginationDto } from 'src/common/dto/pagination.dto';
import { Product } from './product';
import { ResponseData } from 'src/common/interfaces/response-data.interface';
import { ProductEntity } from '../infrastructure/entity/product.entity';

export abstract class ProductRepository {
  abstract save(product: Product): Promise<void>;
  abstract update(product: Product, id: string): Promise<void>;
  abstract findOne(idPorduct: string): Promise<Product>;
  abstract findAll(
    paginationDto: PaginationDto,
  ): Promise<ResponseData<Product>>;
  abstract findByIds(ids: string[]): Promise<Product[]>;
}
