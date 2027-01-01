import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';
import {
  MIN_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '../../constants/auth.constants.js';
import { AUTH_ERRORS } from '../../constants/error-messages.constants.js';

export class AuthDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', minLength: MIN_PASSWORD_LENGTH })
  @MinLength(MIN_PASSWORD_LENGTH, {
    message: AUTH_ERRORS.PASSWORD_TOO_SHORT,
  })
  @IsString()
  password: string;
}

export class RegisterDto extends AuthDto {
  @ApiProperty({ example: 'John', minLength: MIN_NAME_LENGTH })
  @IsString()
  @MinLength(MIN_NAME_LENGTH, {
    message: AUTH_ERRORS.NAME_TOO_SHORT,
  })
  name: string;
}

export class RefreshTokenDto {
  @ApiProperty({ description: 'Refresh token from login or register' })
  @IsString()
  refreshToken: string;
}

export class AuthUserResponse {
  @ApiProperty()
  id: string;

  @ApiProperty({ example: 'user@example.com' })
  email: string;
}

export class AuthResponse {
  @ApiProperty({ type: AuthUserResponse })
  user: AuthUserResponse;

  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  refreshToken: string;
}
