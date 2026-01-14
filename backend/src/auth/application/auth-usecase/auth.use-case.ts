import { Injectable } from '@nestjs/common';
import { AuthRepository } from 'src/auth/domain/auth-repository.interface';
import { LoginAuthDto } from 'src/auth/infraestructure/controllers/dto/login-auth.dto';
import { AuthUseCaseDto } from './auth.use-case.dto';
import { Auth } from 'src/auth/domain/auth';

@Injectable()
export class AuthUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(
    authUseCaseDto: AuthUseCaseDto,
  ): Promise<{ user: Auth; token: string }> {
    const user = await this.authRepository.login(authUseCaseDto);
    const token = this.authRepository.getJwt({ id: user.id });
    return { user, token };
  }
}
