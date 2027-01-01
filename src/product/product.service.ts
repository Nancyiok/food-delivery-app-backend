import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductDto } from './dto/product.dto.js';
import { PRODUCT_ERRORS } from '../constants/error-messages.constants.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { generateSlug } from '../utils/generate-slug.js';
import { returnProductObject } from './return-product-object.js';
import { CategoryService } from '../category/category.service.js';

@Injectable()
export class ProductService {
  constructor(
    private prisma: PrismaService,
    private categoryService: CategoryService,
  ) {}

  async getAll(searchTerm?: string) {
    if (searchTerm) return this.search(searchTerm);
    return this.prisma.product.findMany({
      select: returnProductObject,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async search(searchTerm: string) {
    return this.prisma.product.findMany({
      where: {
        OR: [
          {
            name: {
              contains: searchTerm,
              mode: 'insensitive',
            },
          },
          {
            description: {
              contains: searchTerm,
              mode: 'insensitive',
            },
          },
        ],
      },
      select: returnProductObject,
    });
  }

  async getById(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      select: returnProductObject,
    });

    if (!product) {
      throw new NotFoundException(PRODUCT_ERRORS.NOT_FOUND);
    }
    return product;
  }

  async bySlug(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug },
      select: returnProductObject,
    });

    if (!product) {
      throw new NotFoundException(PRODUCT_ERRORS.NOT_FOUND);
    }
    return product;
  }

  async byCategory(categorySlug: string) {
    const products = await this.prisma.product.findMany({
      where: {
        category: {
          slug: categorySlug,
        },
      },
      select: returnProductObject,
    });

    if (!products.length) throw new NotFoundException(PRODUCT_ERRORS.LIST_NOT_FOUND);

    return products;
  }

  async create(dto: ProductDto) {
    await this.categoryService.getById(dto.categoryId);

    return this.prisma.product.create({
      data: {
        name: dto.name,
        slug: generateSlug(dto.name),
        image: dto.image,
        description: dto.description,
        price: dto.price,
        categoryId: dto.categoryId,
      },
    });
  }

  async update(id: string, dto: ProductDto) {
    const { name, description, price, categoryId, image } = dto;

    await this.getById(id);
    await this.categoryService.getById(categoryId);

    return this.prisma.product.update({
      where: {
        id,
      },
      data: {
        name,
        description,
        price,
        image,
        slug: generateSlug(name),
        category: {
          connect: {
            id: categoryId,
          },
        },
      },
    });
  }

  async delete(id: string) {
    await this.getById(id);

    return this.prisma.product.delete({
      where: { id },
    });
  }
}
