import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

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
