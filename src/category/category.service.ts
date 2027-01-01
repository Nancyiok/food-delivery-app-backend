import { Injectable, NotFoundException } from '@nestjs/common';
import { CategoryDto } from './dto/category.dto.js';
import { CATEGORY_ERRORS } from '../constants/error-messages.constants.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { returnCategoryObject } from './return-category-object.js';
import { generateSlug } from '../utils/generate-slug.js';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return this.prisma.category.findMany({
      select: returnCategoryObject,
    });
  }

  async getById(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      select: returnCategoryObject,
    });

    if (!category) {
      throw new NotFoundException(CATEGORY_ERRORS.NOT_FOUND);
    }
    return category;
  }

  async bySlug(slug: string) {
    const category = await this.prisma.category.findUnique({
      where: { slug },
      select: returnCategoryObject,
    });

    if (!category) {
      throw new NotFoundException(CATEGORY_ERRORS.NOT_FOUND);
    }
    return category;
  }

  async create(dto: CategoryDto) {
    return this.prisma.category.create({
      data: {
        name: dto.name,
        slug: generateSlug(dto.name),
        image: dto.image,
      },
    });
  }

  async update(id: string, dto: CategoryDto) {
    await this.getById(id);

    return this.prisma.category.update({
      where: { id },
      data: {
        name: dto.name,
        slug: generateSlug(dto.name),
        image: dto.image,
      },
    });
  }

  async delete(id: string) {
    await this.getById(id);

    return this.prisma.category.delete({
      where: { id },
    });
  }
}
