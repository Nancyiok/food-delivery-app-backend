import { Injectable, NotFoundException } from '@nestjs/common';
import { CATEGORY_ERRORS } from '../constants/error-messages.constants.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { returnCategoryObject } from '../prisma/return-objects.js';
import { generateSlug } from '../utils/generate-slug.js';
import { CategoryDto } from './dto/category.dto.js';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return this.prisma.category.findMany({
      select: returnCategoryObject,
    });
  }

  async getById(id: string) {
    return this.findOne({ id });
  }

  async getBySlug(slug: string) {
    return this.findOne({ slug });
  }

  async create(dto: CategoryDto) {
    return this.prisma.category.create({
      data: this.toCategoryData(dto),
    });
  }

  async update(id: string, dto: CategoryDto) {
    await this.getById(id);

    return this.prisma.category.update({
      where: { id },
      data: this.toCategoryData(dto),
    });
  }

  async delete(id: string) {
    await this.getById(id);

    return this.prisma.category.delete({
      where: { id },
    });
  }

  private async findOne(where: Prisma.CategoryWhereUniqueInput) {
    const category = await this.prisma.category.findUnique({
      where,
      select: returnCategoryObject,
    });

    if (!category) {
      throw new NotFoundException(CATEGORY_ERRORS.NOT_FOUND);
    }

    return category;
  }

  private toCategoryData({ name, image }: CategoryDto) {
    return { name, slug: generateSlug(name), image };
  }
}
