import { Injectable, NotFoundException } from '@nestjs/common';
import { CategoryService } from '../category/category.service.js';
import { PRODUCT_ERRORS } from '../constants/error-messages.constants.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { returnProductObject } from '../prisma/return-objects.js';
import { generateSlug } from '../utils/generate-slug.js';
import { ProductDto } from './dto/product.dto.js';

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
      orderBy: { createdAt: 'desc' },
    });
  }

  async getById(id: string) {
    return this.findOne({ id });
  }

  async getBySlug(slug: string) {
    return this.findOne({ slug });
  }

  async getByCategory(categorySlug: string) {
    const products = await this.prisma.product.findMany({
      where: { category: { slug: categorySlug } },
      select: returnProductObject,
    });

    if (!products.length) {
      throw new NotFoundException(PRODUCT_ERRORS.LIST_NOT_FOUND);
    }

    return products;
  }

  async create(dto: ProductDto) {
    await this.categoryService.getById(dto.categoryId);

    return this.prisma.product.create({
      data: this.toProductData(dto),
    });
  }

  async update(id: string, dto: ProductDto) {
    await this.getById(id);
    await this.categoryService.getById(dto.categoryId);

    return this.prisma.product.update({
      where: { id },
      data: this.toProductData(dto),
    });
  }

  async delete(id: string) {
    await this.getById(id);

    return this.prisma.product.delete({
      where: { id },
    });
  }

  private async search(searchTerm: string) {
    const filter = {
      contains: searchTerm,
      mode: 'insensitive',
    } satisfies Prisma.StringFilter;

    return this.prisma.product.findMany({
      where: {
        OR: [{ name: filter }, { description: filter }],
      },
      select: returnProductObject,
    });
  }

  private async findOne(where: Prisma.ProductWhereUniqueInput) {
    const product = await this.prisma.product.findUnique({
      where,
      select: returnProductObject,
    });

    if (!product) {
      throw new NotFoundException(PRODUCT_ERRORS.NOT_FOUND);
    }

    return product;
  }

  private toProductData(dto: ProductDto) {
    const { name, description, price, image, categoryId } = dto;

    return {
      name,
      slug: generateSlug(name),
      description,
      price,
      image,
      categoryId,
    };
  }
}
