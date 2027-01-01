import { ApiProperty } from '@nestjs/swagger';
import { ProductResponse } from '../../product/dto/product-response.dto.js';

export class OrderItemResponse {
  @ApiProperty()
  id: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({ example: 5, description: 'Price of one item in USD' })
  price: number;

  @ApiProperty({ type: String, nullable: true })
  orderId: string | null;

  @ApiProperty({ type: String, nullable: true })
  productId: string | null;

  @ApiProperty({ type: ProductResponse, nullable: true })
  product: ProductResponse | null;
}

export class OrderResponse {
  @ApiProperty()
  id: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ example: 10, description: 'Order total in USD' })
  total: number;

  @ApiProperty({ type: String, nullable: true })
  userId: string | null;

  @ApiProperty({ type: [OrderItemResponse] })
  items: OrderItemResponse[];
}

export class PlaceOrderResponse {
  @ApiProperty({ description: 'Stripe client secret to confirm the payment' })
  clientSecret: string;
}
