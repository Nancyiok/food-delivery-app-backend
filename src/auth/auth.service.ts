import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { faker } from '@faker-js/faker';
import { hash, verify } from 'argon2';
import {
  ACCESS_TOKEN_EXPIRES_IN,
  REFRESH_TOKEN_EXPIRES_IN,
} from '../constants/auth.constants.js';
import {
  AUTH_ERRORS,
  USER_ERRORS,
} from '../constants/error-messages.constants.js';
import type { User } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { userScopes } from '../prisma/scopes.js';
import { AuthDto, AuthResponse, RegisterDto } from './dto/auth.dto.js';
import type { JwtPayload } from './jwt.strategy.js';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const oldUser = await this.prisma.user.findUnique(
      userScopes.byEmail(dto.email),
    );

    if (oldUser) {
      throw new BadRequestException(AUTH_ERRORS.USER_ALREADY_EXISTS);
    }

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        name: dto.name,
        avatarPath: faker.image.avatar(),
        password: await hash(dto.password),
        phone: faker.phone.number(),
      },
    });

    return this.buildAuthResponse(user);
  }

  async login(dto: AuthDto) {
    const user = await this.validateUser(dto);

    return this.buildAuthResponse(user);
  }

  async getNewTokens(refreshToken: string) {
    const { id } = await this.verifyRefreshToken(refreshToken);
    const user = await this.prisma.user.findUnique(userScopes.byId(id));

    if (!user) {
      throw new UnauthorizedException(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
    }

    return this.buildAuthResponse(user);
  }

  private async validateUser(dto: AuthDto) {
    const user = await this.prisma.user.findUnique(
      userScopes.byEmail(dto.email),
    );

    if (!user) {
      throw new NotFoundException(USER_ERRORS.NOT_FOUND);
    }

    const isValid = await verify(user.password, dto.password);

    if (!isValid) {
      throw new UnauthorizedException(AUTH_ERRORS.INVALID_CREDENTIALS);
    }

    return user;
  }

  private async verifyRefreshToken(refreshToken: string) {
    try {
      return await this.jwt.verifyAsync<JwtPayload>(refreshToken);
    } catch {
      throw new UnauthorizedException(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
    }
  }

  private buildAuthResponse(user: User) {
    return new AuthResponse(user, this.issueTokens(user.id));
  }

  private issueTokens(userId: string) {
    const payload: JwtPayload = { id: userId };

    return {
      accessToken: this.jwt.sign(payload, {
        expiresIn: ACCESS_TOKEN_EXPIRES_IN,
      }),
      refreshToken: this.jwt.sign(payload, {
        expiresIn: REFRESH_TOKEN_EXPIRES_IN,
      }),
    };
  }
}
