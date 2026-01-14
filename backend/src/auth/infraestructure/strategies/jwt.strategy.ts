import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthEntity } from '../repositories/entities/auth.entity';
import { JwtPayload } from '../controllers/dto/jwt-payload.interace';
import { Request } from 'express';
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectRepository(AuthEntity)
    private readonly userReposity: Repository<AuthEntity>,
  ) {
    super({
      secretOrKey: process.env.JWT_SECRET || '',
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => {
          return req?.cookies?.jwt;
        },
      ]),
    });
  }

  async validate(payload: JwtPayload): Promise<AuthEntity> {
    const { id } = payload;
    const user = await this.userReposity.findOneBy({ id });
    if (!user) throw new UnauthorizedException('Token not valid');
    if (!user?.isActive) throw new UnauthorizedException('User is inactive');

    return user;
  }
}
