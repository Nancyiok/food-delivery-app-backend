import { ApiProperty } from '@nestjs/swagger';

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

// create and update return the whole database record
export class SavedCategoryResponse extends CategoryResponse {
  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
