import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateAuthDto } from '../dto/create-auth.dto';
import { IsString } from 'class-validator';

export class UpdateAuthDto extends PartialType(CreateAuthDto) {
  @IsString()
  @ApiProperty({
    description: 'Contraseña actual',
  })
  actualPassword: string;
}
