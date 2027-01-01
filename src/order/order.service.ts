import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { ORDER_ERRORS } from '../constants/error-messages.constants.js';
import {
  CENTS_IN_DOLLAR,
  MIN_ORDER_TOTAL_USD,
} from '../constants/order.constants.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { orderScopes } from '../prisma/scopes.js';
import { OrderDto, OrderItemDto } from './dto/order.dto.js';

@Injectable()
export class OrderService {
  private stripe: Stripe;

  constructor(
    private prisma: PrismaService,
    configService: ConfigService,
  ) {
    this.stripe = new Stripe(
      configService.getOrThrow<string>('STRIPE_SECRET_KEY'),
    );
  }

  async getAll() {
    return this.findOrders();
  }

  async getByUserId(userId: string) {
    return this.findOrders(orderScopes.byUserId(userId));
  }

  async placeOrder(dto: OrderDto, userId: string) {
    const total = this.calculateTotal(dto.items);

    if (total < MIN_ORDER_TOTAL_USD) {
      throw new BadRequestException(ORDER_ERRORS.TOTAL_TOO_SMALL);
    }

    await this.prisma.order.create({
      data: {
        items: { create: dto.items },
        total,
        user: { connect: { id: userId } },
      },
    });

    const clientSecret = await this.createPayment(total, userId);

    return { clientSecret };
  }

  private async findOrders(scope?: { where: Prisma.OrderWhereInput }) {
    return this.prisma.order.findMany({
      ...scope,
      ...orderScopes.newestFirst(),
      ...orderScopes.withItems(),
    });
  }

  private calculateTotal(items: OrderItemDto[]) {
    return items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

  private async createPayment(total: number, userId: string) {
    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: Math.round(total * CENTS_IN_DOLLAR),
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
      description: `Order by userId ${userId}`,
    });

    return paymentIntent.client_secret;
  }
}
