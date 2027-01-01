import { Injectable, NotFoundException } from '@nestjs/common';
import { CategoryService } from '../category/category.service.js';
import { PRODUCT_ERRORS } from '../constants/error-messages.constants.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { productScopes } from '../prisma/scopes.js';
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
      ...productScopes.newestFirst(),
      ...productScopes.withCategory(),
    });
  }

  async getById(id: string) {
    return this.findOne(productScopes.byId(id));
  }

  async getBySlug(slug: string) {
    return this.findOne(productScopes.bySlug(slug));
  }

  async getByCategory(categorySlug: string) {
    const products = await this.prisma.product.findMany({
      ...productScopes.byCategorySlug(categorySlug),
      ...productScopes.withCategory(),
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
      ...productScopes.withCategory(),
    });
  }

  async update(id: string, dto: ProductDto) {
    await this.getById(id);
    await this.categoryService.getById(dto.categoryId);

    return this.prisma.product.update({
      ...productScopes.byId(id),
      data: this.toProductData(dto),
      ...productScopes.withCategory(),
    });
  }

  async delete(id: string) {
    await this.getById(id);

    return this.prisma.product.delete(productScopes.byId(id));
  }

  private async search(searchTerm: string) {
    return this.prisma.product.findMany({
      ...productScopes.bySearchTerm(searchTerm),
      ...productScopes.withCategory(),
    });
  }

  private async findOne(scope: { where: Prisma.ProductWhereUniqueInput }) {
    const product = await this.prisma.product.findUnique({
      ...scope,
      ...productScopes.withCategory(),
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
