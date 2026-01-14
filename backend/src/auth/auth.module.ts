import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthEntity } from './infraestructure/repositories/entities/auth.entity';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './infraestructure/strategies/jwt.strategy';
import { AuthUseCase } from './application/auth-usecase/auth.use-case';
import { AuthRepository } from './domain/auth-repository.interface';
import { TypeormAuthRepository } from './infraestructure/repositories/typeorm-auth.repository';
import { AuthController } from './infraestructure/controllers/login-auth/auth.controller';
import { LogoutAuthController } from './infraestructure/controllers/logout-auth/logout.controller';
import { CreateAuthController } from './infraestructure/controllers/create-auth/create-auth.controller';
import { ValidateTokenController } from './infraestructure/controllers/validate-token/validate-token.controller';
import { ValidateTokenUseCase } from './application/validate-token-usecase/validate-token.usecase';
import { createAuthUseCase } from './application/create-auth-usecase/create-auth.usecase';
import { UpdateAuthController } from './infraestructure/controllers/update-auth/update-auth.controller';
import { UpdateAuthUseCase } from './application/update-auth-usecase/update-auth.usecase';

@Module({
  imports: [
    TypeOrmModule.forFeature([AuthEntity]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: process.env.JWT_SECRET,
        signOptions: {
          expiresIn: '2h',
        },
      }),
    }),
  ],
  controllers: [
    AuthController,
    LogoutAuthController,
    CreateAuthController,
    ValidateTokenController,
    UpdateAuthController,
  ],
  providers: [
    JwtStrategy,
    AuthUseCase,
    createAuthUseCase,
    ValidateTokenUseCase,
    UpdateAuthUseCase,
    TypeormAuthRepository,
    {
      provide: AuthRepository,
      useClass: TypeormAuthRepository,
    },
  ],
  exports: [TypeOrmModule, PassportModule, JwtModule, JwtStrategy],
})
export class AuthModule {}
