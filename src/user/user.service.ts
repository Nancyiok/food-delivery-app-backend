import { Injectable, NotFoundException } from '@nestjs/common';
import { USER_ERRORS } from '../constants/error-messages.constants.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { userScopes } from '../prisma/scopes.js';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async getById(id: string) {
    const user = await this.prisma.user.findUnique({
      ...userScopes.byId(id),
      ...userScopes.withoutPassword(),
      ...userScopes.withFavorites(),
    });

    if (!user) {
      throw new NotFoundException(USER_ERRORS.NOT_FOUND);
    }

    return user;
  }

  async toggleFavorite(userId: string, productId: string) {
    const user = await this.getById(userId);
    const isFavorite = user.favorites.some(
      (product) => product.id === productId,
    );

    await this.prisma.user.update({
      ...userScopes.byId(user.id),
      data: {
        favorites: {
          [isFavorite ? 'disconnect' : 'connect']: { id: productId },
        },
      },
    });

    return { message: 'Success' };
  }
}
