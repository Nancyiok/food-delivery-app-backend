import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';
import { MIN_PASSWORD_LENGTH } from '../../constants/auth.constants.js';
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
