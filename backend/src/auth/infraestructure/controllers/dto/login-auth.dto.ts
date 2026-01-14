import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class LoginAuthDto {
  @IsEmail()
  @ApiProperty({
    description: 'Indica el correo',
    type: 'string',
  })
  email: string;

  @IsString()
  @ApiProperty({
    description: 'Indica el valor de la contraseña',
    type: 'string',
  })
  password: string;
}
