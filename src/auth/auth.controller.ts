import {
	Controller,
	Get,
	Post,
	Body,
	Patch,
	Param,
	Delete
} from '@nestjs/common'
import { AuthService } from './auth.service.js'
import { AuthDto } from './dto/auth.dto.js'
import { HttpCode, UsePipes, ValidationPipe } from '@nestjs/common'

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Post('register')
	register(@Body() dto: AuthDto) {
		return this.authService.register(dto)
	}
}
