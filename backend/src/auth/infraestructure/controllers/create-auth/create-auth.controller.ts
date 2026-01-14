import { Controller, Post, Body, Res, Get, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { createAuthUseCase } from 'src/auth/application/create-auth-usecase/create-auth.usecase';
import { CreateAuthDto } from 'src/auth/infraestructure/controllers/dto/create-auth.dto';

@ApiBearerAuth()
@ApiTags('auth')
@Controller('auth')
export class CreateAuthController {
  constructor(private readonly createAuthUseCase: createAuthUseCase) {}

  @Post()
  async create(
    @Body() createAuthDto: CreateAuthDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const responseCreate = await this.createAuthUseCase.execute(createAuthDto);
    res.cookie('jwt', responseCreate.token, {
      httpOnly: true,
      secure: true,
      maxAge: 1000 * 60 * 60,
    });
    return responseCreate;
  }
}
