import { Auth } from './auth';
import { AuthUseCaseDto } from '../application/auth-usecase/auth.use-case.dto';
import { JwtPayload } from '../infraestructure/controllers/dto/jwt-payload.interace';
import { CreateAuthUsecaseDto } from '../application/create-auth-usecase/create-auth.usecase.dto';

export abstract class AuthRepository {
  abstract create(createUserUsecaseDto: CreateAuthUsecaseDto): Promise<Auth>;

  abstract login(authUseCaseDto: AuthUseCaseDto): Promise<Auth>;

  abstract validateToken(token: string): Promise<void>;

  abstract getJwt(payload: JwtPayload): string;

  abstract codePassword(password: string): string;

  abstract update(update: Auth): Promise<void>;

  abstract getOne(id: string): Promise<Auth>;
}
