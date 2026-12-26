import { IsString, MinLength } from 'class-validator';
import { AuthDto } from './auth.dto.js';

export class RegisterDto extends AuthDto {
  @IsString()
  @MinLength(2, {
    message: 'Name must be at least 2 characters long',
  })
  name: string;
}
