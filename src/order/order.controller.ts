import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { Auth } from '../auth/decorators/auth.decorators.js';
import { CurrentUser } from '../auth/decorators/user.decrator.js';
import { OrderDto } from './dto/order.dto.js';
import { OrderService } from './order.service.js';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ORDER_ERRORS } from '../constants/error-messages.constants.js';
import { OrderResponse, PlaceOrderResponse } from './dto/order-response.dto.js';

@ApiTags('Order')
@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @ApiOperation({ summary: 'Get all orders, newest first' })
  @ApiOkResponse({ type: [OrderResponse] })
  @Get()
  @Auth()
  getAll() {
    return this.orderService.getAll();
  }

  @ApiOperation({ summary: 'Get orders of the current user' })
  @ApiOkResponse({ type: [OrderResponse] })
  @Get('by-user')
  @Auth()
  getByUserId(@CurrentUser('id') userId: string) {
    return this.orderService.getByUserId(userId);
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
