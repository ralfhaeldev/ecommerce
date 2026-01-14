import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AuthRepository } from 'src/auth/domain/auth-repository.interface';
import { Repository } from 'typeorm';
import { instanceToInstance } from 'class-transformer';
import { AuthEntity } from 'src/auth/infraestructure/repositories/entities/auth.entity';
import { handleDBExceptions } from 'src/common/exceptions/database-exception.handler';
import { JwtPayload } from 'src/auth/infraestructure/controllers/dto/jwt-payload.interace';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { AuthUseCaseDto } from 'src/auth/application/auth-usecase/auth.use-case.dto';
import { Auth } from 'src/auth/domain/auth';
import { CreateAuthUsecaseDto } from 'src/auth/application/create-auth-usecase/create-auth.usecase.dto';
import { isUUID } from 'class-validator';

@Injectable()
export class TypeormAuthRepository implements AuthRepository {
  constructor(
    @InjectRepository(AuthEntity)
    private repository: Repository<AuthEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async create(createUserUsecaseDto: CreateAuthUsecaseDto): Promise<Auth> {
    try {
      const user = this.repository.create(createUserUsecaseDto);
      await this.repository.save(user);
      const userWithoutPassword = instanceToInstance(user);

      return userWithoutPassword;
    } catch (error) {
      handleDBExceptions(error);
    }
  }

  codePassword(password: string): string {
    return bcrypt.hashSync(password, 10);
  }

  getJwt(payload: JwtPayload): string {
    return this.jwtService.sign(payload);
  }

  async login(authUseCaseDto: AuthUseCaseDto): Promise<Auth> {
    const { email, password } = authUseCaseDto;

    const user = await this.repository.findOne({
      where: { email },
      select: {
        email: true,
        fullName: true,
        password: true,
        id: true,
      },
    });

    if (!user)
      throw new UnauthorizedException('Creedenciales invalidas(email)');
    if (!bcrypt.compareSync(password, user.password))
      throw new UnauthorizedException('Credenciales invalidas(password)');

    const userPlain = instanceToInstance(user);

    return userPlain;
  }

  async validateToken(token: string): Promise<void> {
    try {
      const payload = this.jwtService.verify<JwtPayload>(token);
      const user = await this.repository.findOne({
        where: { id: payload.id },
        select: { id: true, email: true, fullName: true },
      });

      if (!user) throw new UnauthorizedException('Usuario no encontrado');
    } catch (error) {
      throw new UnauthorizedException('Token no válido');
    }
  }

  async getOne(id: string): Promise<Auth> {
    let auth: AuthEntity | null = null;

    if (isUUID(id)) {
      auth = await this.repository.findOne({
        where: { id },
        select: {
          id: true,
          email: true,
          fullName: true,
          password: true,
          isActive: true,
        },
      });
    }
    if (!auth) throw new NotFoundException(`usuario no encontrado`);
    return {
      id: auth.id,
      email: auth.email,
      fullName: auth.fullName,
      password: auth.password,
      isActive: auth.isActive,
    };
  }

  async update(update: Auth): Promise<void> {
    try {
      const existing = await this.repository.preload({ ...update });
      if (!existing) {
        throw new NotFoundException(`usuario no existe`);
      }

      await this.repository.save(existing);
    } catch (error) {
      handleDBExceptions(error);
    }
  }
}
