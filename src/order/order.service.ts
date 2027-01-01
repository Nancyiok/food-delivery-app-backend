import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';
import {
  CENTS_IN_DOLLAR,
  MIN_ORDER_TOTAL_USD,
} from '../constants/order.constants.js';
import { ORDER_ERRORS } from '../constants/error-messages.constants.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { returnProductObject } from '../product/return-product-object.js';
import { OrderDto } from './dto/order.dto.js';
import { BadRequestException } from '@nestjs/common';

@Injectable()
export class OrderService {
  private stripe: Stripe;
  constructor(private prisma: PrismaService) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? '');
  }

  async getAll() {
    return this.prisma.order.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        items: {
          include: {
            product: {
              select: returnProductObject,
            },
          },
        },
      },
    });
  }

  async getByUserId(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        items: {
          include: {
            product: {
              select: returnProductObject,
            },
          },
        },
      },
    });
  }

  async placeOrder(dto: OrderDto, userId: string) {
    const total = dto.items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );

    if (total < MIN_ORDER_TOTAL_USD) {
      throw new BadRequestException(ORDER_ERRORS.TOTAL_TOO_SMALL);
    }

    const order = await this.prisma.order.create({
      data: {
        items: {
          create: dto.items,
        },
        total,
        user: {
          connect: { id: userId },
        },
      },
    });

    const totalInCents = Math.round(total * CENTS_IN_DOLLAR);

    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: totalInCents,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
      description: `Order by userId ${order.userId}`,
    });

    return { clientSecret: paymentIntent.client_secret };
  }
}
