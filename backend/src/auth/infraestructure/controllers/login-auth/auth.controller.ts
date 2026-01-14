import { Controller, Post, Body, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { AuthUseCase } from 'src/auth/application/auth-usecase/auth.use-case';
import { LoginAuthDto } from 'src/auth/infraestructure/controllers/dto/login-auth.dto';

@ApiBearerAuth()
@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authUseCase: AuthUseCase) {}

  @Post('login')
  async login(
    @Body() loginAuthDto: LoginAuthDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const responseLogin = await this.authUseCase.execute(loginAuthDto);
    res.cookie('jwt', responseLogin.token, {
      httpOnly: true,
      secure: true,
      maxAge: 1000 * 60 * 60,
    });

    return responseLogin;
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('jwt', {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });
    return { message: 'Logout exitoso' };
  }
}
