import { Auth } from 'src/auth/domain/auth';
import { AuthRepository } from 'src/auth/domain/auth-repository.interface';
import { UpdateAuthUsecaseDto } from './update-auth.usecase.dto';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { LoginResponse } from 'src/auth/domain/login-response.interface';

@Injectable()
export class UpdateAuthUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(
    updateAuthUseCaseDto: UpdateAuthUsecaseDto,
    id: string,
  ): Promise<LoginResponse> {
    const auth = await this.authRepository.getOne(id);

    if (!auth) throw new UnauthorizedException('credenciales invalidas');
    if (
      !bcrypt.compareSync(updateAuthUseCaseDto.actualPassword, auth.password!)
    )
      throw new UnauthorizedException('credentials are not valid (password)');

    const { actualPassword, ...data } = updateAuthUseCaseDto;
    Object.assign(auth, data);
    await this.authRepository.update(auth);
    delete auth.password;
    const token = this.authRepository.getJwt({ id: auth.id });
    return {
      user: auth,
      token,
    };
  }
}
