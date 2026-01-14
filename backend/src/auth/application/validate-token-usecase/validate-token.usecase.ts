import { Injectable } from '@nestjs/common';
import { AuthRepository } from 'src/auth/domain/auth-repository.interface';

@Injectable()
export class ValidateTokenUseCase {
  constructor(private readonly authRepository: AuthRepository) {}
  async execute(token: string) {
    return this.authRepository.validateToken(token);
  }
}
