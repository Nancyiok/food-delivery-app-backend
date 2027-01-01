import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { Auth, CurrentUser } from '../auth/auth.decorators.js';
import { OrderService } from './order.service.js';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ORDER_ERRORS } from '../constants/error-messages.constants.js';
import {
  OrderDto,
  OrderResponse,
  PlaceOrderResponse,
} from './dto/order.dto.js';

@ApiTags('Order')
@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @ApiOperation({ summary: 'Get all orders, newest first' })
  @ApiOkResponse({ type: [OrderResponse] })
  @Get()
  @Auth()
  async getAll() {
    const orders = await this.orderService.getAll();

    return orders.map((order) => new OrderResponse(order));
  }

  @ApiOperation({ summary: 'Get orders of the current user' })
  @ApiOkResponse({ type: [OrderResponse] })
  @Get('by-user')
  @Auth()
  async getByUserId(@CurrentUser('id') userId: string) {
    const orders = await this.orderService.getByUserId(userId);

    return orders.map((order) => new OrderResponse(order));
  }

  @ApiOperation({ summary: 'Place an order and create a Stripe payment' })
  @ApiOkResponse({ type: PlaceOrderResponse })
  @ApiBadRequestResponse({
    description: `Validation failed or ${ORDER_ERRORS.TOTAL_TOO_SMALL}`,
  })
  @HttpCode(HttpStatus.OK)
  @Post()
  @Auth()
  placeOrder(@Body() dto: OrderDto, @CurrentUser('id') userId: string) {
    return this.orderService.placeOrder(dto, userId);
  }
}
