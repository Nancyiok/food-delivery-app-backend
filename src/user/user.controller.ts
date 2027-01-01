import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
} from '@nestjs/common';
import { UserService } from './user.service.js';
import { Auth, CurrentUser } from '../auth/auth.decorators.js';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ToggleFavoriteResponse, UserProfileResponse } from './dto/user.dto.js';

@ApiTags('User')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({ summary: 'Get the current user profile with favorites' })
  @ApiOkResponse({ type: UserProfileResponse })
  @Get('profile')
  @Auth()
  async getProfile(@CurrentUser('id') id: string) {
    const user = await this.userService.getById(id);

    return new UserProfileResponse(user);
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
