import { TypeormAuthRepository } from './typeorm-auth.repository';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import 'reflect-metadata';
import { AuthEntity } from './entities/auth.entity';
import { AuthUseCaseDto } from 'src/auth/application/auth-usecase/auth.use-case.dto';
import { instanceToInstance } from 'class-transformer';
import { CreateAuthUsecaseDto } from '../../../../dist/auth/application/create-auth-usecase/create-auth.usecase.dto';

jest.mock('bcrypt');
jest.mock('class-transformer', () => {
  const actual = jest.requireActual('class-transformer');
  return {
    ...actual,
    instanceToInstance: jest.fn((v) => v),
  };
});

describe('TypeormAuthRepository', () => {
  let repository: TypeormAuthRepository;
  let mockRepo: jest.Mocked<Repository<AuthEntity>>;
  let mockJwt: jest.Mocked<JwtService>;

  beforeEach(() => {
    mockRepo = {
      create: jest.fn(),
      save: jest.fn(),
      findOne: jest.fn(),
    } as unknown as jest.Mocked<Repository<AuthEntity>>;
    mockJwt = {
      sign: jest.fn(),
      verify: jest.fn(),
    } as any;

    repository = new TypeormAuthRepository(mockRepo, mockJwt);
  });

  describe('create', () => {
    it('debe crear un usuario correctamente', async () => {
      const dto: CreateAuthUsecaseDto = {
        fullName: 'Rafael',
        email: 'rafa@test.com',
        password: '123456',
      };

      const createdUser = {
        id: '1',
        fullName: dto.fullName,
        email: dto.email,
        password: dto.password,
        isActive: true,
      } as AuthEntity;

      mockRepo.create.mockReturnValue(createdUser);
      mockRepo.save.mockResolvedValue(createdUser);

      const result = await repository.create(dto);

      expect(mockRepo.create).toHaveBeenCalledWith(dto);
      expect(mockRepo.save).toHaveBeenCalledWith(createdUser);
      expect(result).toEqual(instanceToInstance(createdUser));
    });
  });

  describe('login', () => {
    it('debe loguear correctamente si las credenciales son válidas', async () => {
      const dto: AuthUseCaseDto = {
        email: 'rafa@test.com',
        password: '123456',
      };

      const user = {
        id: '1',
        email: dto.email,
        fullName: 'Rafael',
        password: 'hashedpass',
        isActive: true,
      };

      mockRepo.findOne.mockResolvedValue(user);
      (bcrypt.compareSync as jest.Mock).mockReturnValue(true);
      mockJwt.sign.mockReturnValue('jwt-token');

      const result = await repository.login(dto);

      expect(mockRepo.findOne).toHaveBeenCalledWith({
        where: { email: dto.email },
        select: { email: true, fullName: true, password: true, id: true },
      });
      expect(result).toEqual(user);
    });

    it('debe generar una encriptacion de contraseña', async () => {
      (bcrypt.hashSync as jest.Mock).mockReturnValue('hashedPassword');
      const result = repository.codePassword('myPassword');
      expect(bcrypt.hashSync).toHaveBeenCalledWith('myPassword', 10);
      expect(result).toBe('hashedPassword');
    });

    it('debe lanzar UnauthorizedException si el email no existe', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      await expect(
        repository.login({ email: 'no@test.com', password: '123' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('debe lanzar UnauthorizedException si la contraseña es incorrecta', async () => {
      mockRepo.findOne.mockResolvedValue({
        id: '1',
        email: 'test@test.com',
        password: 'hashed',
        isActive: true,
        fullName: 'Test User',
      });
      (bcrypt.compareSync as jest.Mock).mockReturnValue(false);

      await expect(
        repository.login({ email: 'test@test.com', password: 'wrong' }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('validateToken', () => {
    it('debe devolver el usuario si el token es válido', async () => {
      mockJwt.verify.mockReturnValue({ id: 1 });
      const user = {
        id: '1',
        email: 'test@mail.com',
        fullName: 'Test User',
        password: 'hashedpass',
        isActive: true,
      };
      mockRepo.findOne.mockResolvedValue(user);
      expect(repository.validateToken('token')).resolves.not.toThrow();
    });

    it('debe lanzar UnauthorizedException si el token es inválido', async () => {
      mockJwt.verify.mockImplementation(() => {
        throw new Error('invalid token');
      });
      await expect(repository.validateToken('bad')).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('debe lanzar UnauthorizedException si el usuario no existe', async () => {
      mockJwt.verify.mockReturnValue({ id: 999 });
      mockRepo.findOne.mockResolvedValue(null);

      await expect(repository.validateToken('token')).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });
});
