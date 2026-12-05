import { Module } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { ProductController } from './product.controller.js';
import { CategoryService } from '../category/category.service.js';

@Module({
  controllers: [ProductController],
  providers: [ProductService, CategoryService],
})
export class ProductModule {}
