import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import {
  AuthDto,
  AuthResponse,
  RefreshTokenDto,
  RegisterDto,
} from './dto/auth.dto.js';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import {
  AUTH_ERRORS,
  USER_ERRORS,
} from '../constants/error-messages.constants.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Register a new user' })
  @ApiOkResponse({ type: AuthResponse })
  @ApiBadRequestResponse({
    description: `Validation failed or ${AUTH_ERRORS.USER_ALREADY_EXISTS}`,
  })
  @HttpCode(HttpStatus.OK)
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @ApiOperation({ summary: 'Log in with email and password' })
  @ApiOkResponse({ type: AuthResponse })
  @ApiBadRequestResponse({ description: 'Validation failed' })
  @ApiNotFoundResponse({ description: USER_ERRORS.NOT_FOUND })
  @ApiUnauthorizedResponse({ description: AUTH_ERRORS.INVALID_CREDENTIALS })
  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() dto: AuthDto) {
    return this.authService.login(dto);
  }

  @ApiOperation({ summary: 'Get new tokens by refresh token' })
  @ApiOkResponse({ type: AuthResponse })
  @ApiBadRequestResponse({ description: 'Validation failed' })
  @ApiUnauthorizedResponse({ description: AUTH_ERRORS.INVALID_REFRESH_TOKEN })
  @HttpCode(HttpStatus.OK)
  @Post('login/access-token')
  getNewTokens(@Body() dto: RefreshTokenDto) {
    return this.authService.getNewTokens(dto.refreshToken);
  }
}
