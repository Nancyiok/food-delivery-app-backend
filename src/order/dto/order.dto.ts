import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsString } from 'class-validator';
import type { OrderWithItems } from '../../prisma/scopes.js';
import { ProductResponse } from '../../product/dto/product.dto.js';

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

export class OrderItemResponse {
  @ApiProperty()
  id: string;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({ example: 5, description: 'Price of one item in USD' })
  price: number;

  @ApiProperty({ type: ProductResponse, nullable: true })
  product: ProductResponse | null;

  constructor(item: OrderWithItems['items'][number]) {
    this.id = item.id;
    this.quantity = item.quantity;
    this.price = item.price;
    this.product = item.product ? new ProductResponse(item.product) : null;
  }
}

export class OrderResponse {
  @ApiProperty()
  id: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty({ example: 10, description: 'Order total in USD' })
  total: number;

  @ApiProperty({ type: String, nullable: true })
  userId: string | null;

  @ApiProperty({ type: [OrderItemResponse] })
  items: OrderItemResponse[];

  constructor(order: OrderWithItems) {
    this.id = order.id;
    this.createdAt = order.createdAt;
    this.total = order.total;
    this.userId = order.userId;
    this.items = order.items.map((item) => new OrderItemResponse(item));
  }
}

export class PlaceOrderResponse {
  @ApiProperty({ description: 'Stripe client secret to confirm the payment' })
  clientSecret: string;
}
