import { ApiProperty, OmitType } from '@nestjs/swagger';
import { CategoryResponse } from '../../category/dto/category-response.dto.js';

export class ProductResponse {
  @ApiProperty()
  id: string;

  @ApiProperty({ example: 'Latte' })
  name: string;

  @ApiProperty({ example: 'Espresso with steamed milk' })
  description: string;

  @ApiProperty({ example: 5, description: 'Price in USD' })
  price: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty({ example: 'latte' })
  slug: string;

  @ApiProperty({ example: '/uploads/products/latte.png' })
  image: string;

  @ApiProperty({ type: CategoryResponse, nullable: true })
  category: CategoryResponse | null;
}

// create and update return the whole database record without the category object
export class SavedProductResponse extends OmitType(ProductResponse, [
  'category',
] as const) {
  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ type: String, nullable: true })
  categoryId: string | null;

  @ApiProperty({ type: String, nullable: true })
  userId: string | null;
}
