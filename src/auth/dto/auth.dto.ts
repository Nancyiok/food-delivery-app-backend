import { IsEmail, IsString, MinLength } from 'class-validator';
import { MIN_PASSWORD_LENGTH } from '../../constants/auth.constants.js';
import { AUTH_ERRORS } from '../../constants/error-messages.constants.js';

export class AuthDto {
  @IsEmail()
  email: string;

  @MinLength(MIN_PASSWORD_LENGTH, {
    message: AUTH_ERRORS.PASSWORD_TOO_SHORT,
  })
  @IsString()
  password: string;
}
