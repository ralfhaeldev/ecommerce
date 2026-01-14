import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationDto {
  @IsOptional()
  @IsPositive()
  @Type(() => Number)
  @ApiPropertyOptional({
    description: 'Número de resultados por página',
    example: 10,
  })
  limit?: number;

  @IsOptional()
  @Min(0)
  @Type(() => Number)
  @ApiPropertyOptional({
    description: 'Cantidad de resultados a saltar',
    example: 0,
  })
  offset?: number;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'Término de búsqueda',
    example: 'search-term',
  })
  term: string;
}
