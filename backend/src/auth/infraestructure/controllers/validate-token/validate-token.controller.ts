import { Controller, Get, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { ValidateTokenUseCase } from 'src/auth/application/validate-token-usecase/validate-token.usecase';

@ApiBearerAuth()
@ApiTags('auth')
@Controller('auth')
export class ValidateTokenController {
  constructor(private readonly validateTokenUseCase: ValidateTokenUseCase) {}

  @Get('profile')
  getProfile(@Req() req: Request) {
    const token = req.cookies['jwt'];
    return this.validateTokenUseCase.execute(token);
  }
}
