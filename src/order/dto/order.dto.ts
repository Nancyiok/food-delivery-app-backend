import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsString } from 'class-validator';

export class OrderItemDto {
  @ApiProperty({ example: 5, description: 'Price of one item in USD' })
  @IsNumber()
  price: number;

  @ApiProperty({ description: 'Id of an existing product' })
  @IsString()
  productId: string;

  @ApiProperty({ example: 2 })
  @IsNumber()
  quantity: number;
}

export class OrderDto {
  @ApiProperty({ type: [OrderItemDto] })
  @IsArray()
  items: OrderItemDto[];
}
