import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { DESCRIPTION_PASSWORD } from 'src/common/enums/description-passwprd.enum';

export class CreateAuthDto {
  @IsString()
  @IsEmail()
  @ApiProperty({
    description: 'Ingrese un email correcto',
    example: 'test@gmail.com',
  })
  email: string;

  @IsString()
  @MinLength(6)
  @MaxLength(50)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{8,12}$/, {
    message:
      'La contraseña debe contener al menos una letra mayúscula, una minúscula, un número y un carácter especial, y tener entre 8 y 12 caracteres.',
  })
  @ApiProperty({
    description: DESCRIPTION_PASSWORD.DESCRIPTION,
    example: 'Abcdef1@',
  })
  password: string;

  @IsString()
  @MinLength(6)
  @MaxLength(50)
  @ApiProperty({
    description: 'Nombre completo del usuario',
    example: 'John Doe',
  })
  fullName: string;
}
