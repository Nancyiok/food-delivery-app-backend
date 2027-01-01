import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UserService } from './user.service.js';
import { CurrentUser } from '../auth/decorators/user.decrator.js';
import { Auth } from '../auth/decorators/auth.decorators.js';
import { HttpCode, HttpStatus } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  ToggleFavoriteResponse,
  UserProfileResponse,
} from './dto/user-response.dto.js';

@ApiTags('User')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({ summary: 'Get the current user profile with favorites' })
  @ApiOkResponse({ type: UserProfileResponse })
  @Get('profile')
  @Auth()
  async getProfile(@CurrentUser('id') id: string) {
    return this.userService.getById(id);
  }

  @ApiOperation({ summary: 'Add a product to favorites or remove it' })
  @ApiOkResponse({ type: ToggleFavoriteResponse })
  @HttpCode(HttpStatus.OK)
  @Auth()
  @Patch('profile/favorites/:productId')
  async toggleFavorite(
    @CurrentUser('id') id: string,
    @Param('productId') productId: string,
  ) {
    return this.userService.toggleFavorite(id, productId);
  }
}
