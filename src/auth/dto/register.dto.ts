import { IsString, MinLength } from 'class-validator';
import { MIN_NAME_LENGTH } from '../../constants/auth.constants.js';
import { AUTH_ERRORS } from '../../constants/error-messages.constants.js';
import { AuthDto } from './auth.dto.js';

export class RegisterDto extends AuthDto {
  @IsString()
  @MinLength(MIN_NAME_LENGTH, {
    message: AUTH_ERRORS.NAME_TOO_SHORT,
  })
  name: string;
}
