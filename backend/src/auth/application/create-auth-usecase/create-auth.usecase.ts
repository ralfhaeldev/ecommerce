import { Injectable } from '@nestjs/common';
import { AuthRepository } from 'src/auth/domain/auth-repository.interface';
import { LoginResponse } from 'src/auth/domain/login-response.interface';
import { CreateAuthUsecaseDto } from './create-auth.usecase.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class createAuthUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(authDto: CreateAuthUsecaseDto): Promise<LoginResponse> {
    authDto.password = bcrypt.hashSync(authDto.password, 10);
    const auth = await this.authRepository.create(authDto);
    const token = await this.authRepository.getJwt({ id: auth.id });
    return {
      user: auth,
      token: token,
    };
  }
}
