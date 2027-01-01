import { ApiProperty } from '@nestjs/swagger';
import type { Category } from '../../generated/prisma/client.js';
import type {
  ProductWithCategory,
  UserWithFavorites,
} from '../../prisma/scopes.js';

export class FavoriteCategoryResponse {
  @ApiProperty({ example: 'Coffee' })
  name: string;

  constructor(category: Category) {
    this.name = category.name;
  }
}

export class FavoriteProductResponse {
  @ApiProperty()
  id: string;

  @ApiProperty({ example: 'Latte' })
  name: string;

  @ApiProperty({ example: 5, description: 'Price in USD' })
  price: number;

  @ApiProperty({ example: '/uploads/products/latte.png' })
  image: string;

  @ApiProperty({ example: 'latte' })
  slug: string;

  @ApiProperty({ type: FavoriteCategoryResponse, nullable: true })
  category: FavoriteCategoryResponse | null;

  constructor(product: ProductWithCategory) {
    this.id = product.id;
    this.name = product.name;
    this.price = product.price;
    this.image = product.image;
    this.slug = product.slug;
    this.category = product.category
      ? new FavoriteCategoryResponse(product.category)
      : null;
  }
}

export class UserProfileResponse {
  @ApiProperty()
  id: string;

  @ApiProperty({ example: 'user@example.com' })
  email: string;

  @ApiProperty({ example: 'John' })
  name: string;

  @ApiProperty()
  avatarPath: string;

  @ApiProperty()
  phone: string;

  @ApiProperty({ type: [FavoriteProductResponse] })
  favorites: FavoriteProductResponse[];

  constructor(user: UserWithFavorites) {
    this.id = user.id;
    this.email = user.email;
    this.name = user.name;
    this.avatarPath = user.avatarPath;
    this.phone = user.phone;
    this.favorites = user.favorites.map(
      (product) => new FavoriteProductResponse(product),
    );
  }
}

export class ToggleFavoriteResponse {
  @ApiProperty({ example: 'Success' })
  message: string;
}
