import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Product } from '../../domain/product';
import { ProductRepository } from '../../domain/product.repository';
import { ProductEntity } from '../entity/product.entity';
import { handleDBExceptions } from 'src/common/exceptions/database-exception.handler';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { ResponseData } from 'src/common/interfaces/response-data.interface';
import { isUUID } from 'class-validator';

@Injectable()
export class TypeOrmPostgresProductRepository implements ProductRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly repository: Repository<ProductEntity>,
  ) {}

  async save(product: Product): Promise<void> {
    try {
      const productEntity = this.repository.create(product);
      await this.repository.save(productEntity);
    } catch (error) {
      handleDBExceptions(error);
    }
  }

  async findOne(id: string): Promise<Product> {
    let product: Product | null = null;

    if (isUUID(id)) {
      product = await this.repository.findOneBy({
        id: id,
      });
    }

    if (!product)
      throw new NotFoundException(
        `No se encontraron opciones de producto con ${id}`,
      );
    return product;
  }

  async update(product: Product, id: string): Promise<void> {
    try {
      const existing = await this.repository.preload({ id, ...product });
      if (!existing) {
        throw new NotFoundException(
          `No se encontró el producto con el ID ${product.id}`,
        );
      }

      await this.repository.save(existing);
    } catch (error) {
      handleDBExceptions(error);
    }
  }

  async findAll(paginationDto: PaginationDto): Promise<ResponseData<Product>> {
    const query = this.repository
      .createQueryBuilder('product')
      .skip(paginationDto.offset)
      .take(paginationDto.limit);

    if (paginationDto.term) {
      query.andWhere(
        '(product.description  ILIKE :search OR product.title ILIKE :search)',
        {
          search: `%${paginationDto.term}%`,
        },
      );
    }

    const [data, total] = await query.getManyAndCount();

    return {
      data,
      total,
    };
  }

  async findByIds(ids: string[]): Promise<ProductEntity[]> {
    return this.repository.find({
      where: { id: In(ids) },
    });
  }
}
