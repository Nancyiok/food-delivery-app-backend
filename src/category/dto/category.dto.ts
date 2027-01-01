import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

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
}

export class SavedCategoryResponse extends CategoryResponse {
  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
