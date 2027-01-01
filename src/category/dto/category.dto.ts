import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import type { Category } from '../../generated/prisma/client.js';

export class CategoryDto {
  @ApiProperty({ example: 'Burgers' })
  @IsString()
  name: string;

  @ApiProperty({ example: '/uploads/categories/burger.png' })
  @IsString()
  image: string;
}

export class CategoryResponse {
  @ApiProperty()
  id: string;

  @ApiProperty({ example: 'Burgers' })
  name: string;

  @ApiProperty({ example: 'burgers' })
  slug: string;

  @ApiProperty({ example: '/uploads/categories/burger.png' })
  image: string;

  constructor(category: Category) {
    this.id = category.id;
    this.name = category.name;
    this.slug = category.slug;
    this.image = category.image;
  }
}
