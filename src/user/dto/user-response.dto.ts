import { ApiProperty } from '@nestjs/swagger';

export class FavoriteCategoryResponse {
  @ApiProperty({ example: 'Coffee' })
  name: string;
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
}

export class ToggleFavoriteResponse {
  @ApiProperty({ example: 'Success' })
  message: string;
}
