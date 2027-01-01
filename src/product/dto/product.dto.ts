import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';
import { CategoryResponse } from '../../category/dto/category.dto.js';
import type { ProductWithCategory } from '../../prisma/scopes.js';

export class ProductDto {
  @ApiProperty({ example: 'Latte' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Espresso with steamed milk' })
  @IsString()
  description: string;

  @ApiProperty({ example: '/uploads/products/latte.png' })
  @IsString()
  image: string;

  @ApiProperty({ description: 'Id of an existing category' })
  @IsString()
  categoryId: string;

  @ApiProperty({ example: 5, description: 'Price in USD' })
  @IsNumber()
  price: number;
}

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

  constructor(product: ProductWithCategory) {
    this.id = product.id;
    this.name = product.name;
    this.description = product.description;
    this.price = product.price;
    this.createdAt = product.createdAt;
    this.slug = product.slug;
    this.image = product.image;
    this.category = product.category
      ? new CategoryResponse(product.category)
      : null;
  }
}
