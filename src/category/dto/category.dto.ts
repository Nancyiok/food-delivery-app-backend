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
