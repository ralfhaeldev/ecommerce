import {
  Controller,
  Body,
  Res,
  Patch,
  Param,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';

import { UpdateAuthUseCase } from 'src/auth/application/update-auth-usecase/update-auth.usecase';
import { UpdateAuthDto } from './update-auth.dto';
import { AuthGuard } from '@nestjs/passport';

@ApiBearerAuth()
@ApiTags('auth')
@Controller('auth')
export class UpdateAuthController {
  constructor(private readonly updateAuthUseCase: UpdateAuthUseCase) {}

  @ApiCookieAuth('jwt')
  @Patch(':id')
  @UseGuards(AuthGuard())
  async run(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateAuthDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const responseCreate = await this.updateAuthUseCase.execute(dto, id);
    res.cookie('jwt', responseCreate.token, {
      httpOnly: true,
      secure: true,
      maxAge: 1000 * 60 * 60,
    });
    return responseCreate.user;
  }
}
