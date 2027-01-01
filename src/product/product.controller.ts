import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
} from '@nestjs/common';
import { ProductService } from './product.service.js';
import { HttpCode, HttpStatus } from '@nestjs/common';
import { ProductDto } from './dto/product.dto.js';
import { Auth } from '../auth/decorators/auth.decorators.js';
import {
  ApiBadRequestResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import {
  CATEGORY_ERRORS,
  PRODUCT_ERRORS,
} from '../constants/error-messages.constants.js';
import {
  ProductResponse,
  SavedProductResponse,
} from './dto/product-response.dto.js';

@ApiTags('Product')
@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @ApiOperation({
    summary: 'Get all products or search by name and description',
  })
  @ApiQuery({ name: 'searchTerm', required: false, example: 'latte' })
  @ApiOkResponse({ type: [ProductResponse] })
  @Get()
  async getAll(@Query('searchTerm') searchTerm?: string) {
    return this.productService.getAll(searchTerm);
  }

  @ApiOperation({ summary: 'Get a product by id' })
  @ApiOkResponse({ type: ProductResponse })
  @ApiNotFoundResponse({ description: PRODUCT_ERRORS.NOT_FOUND })
  @Get('by-id/:id')
  async getById(@Param('id') id: string) {
    return this.productService.getById(id);
  }

  @ApiOperation({ summary: 'Get a product by slug' })
  @ApiOkResponse({ type: ProductResponse })
  @ApiNotFoundResponse({ description: PRODUCT_ERRORS.NOT_FOUND })
  @Get('by-slug/:slug')
  async getBySlug(@Param('slug') slug: string) {
    return this.productService.bySlug(slug);
  }

  @ApiOperation({ summary: 'Get products of a category' })
  @ApiOkResponse({ type: [ProductResponse] })
  @ApiNotFoundResponse({ description: PRODUCT_ERRORS.LIST_NOT_FOUND })
  @Get('by-category/:categorySlug')
  async getByCategory(@Param('categorySlug') categorySlug: string) {
    return this.productService.byCategory(categorySlug);
  }

  @ApiOperation({ summary: 'Create a product' })
  @ApiOkResponse({ type: SavedProductResponse })
  @ApiBadRequestResponse({ description: 'Validation failed' })
  @ApiNotFoundResponse({ description: CATEGORY_ERRORS.NOT_FOUND })
  @Auth()
  @HttpCode(HttpStatus.OK)
  @Post()
  async create(@Body() dto: ProductDto) {
    return this.productService.create(dto);
  }

  @ApiOperation({ summary: 'Update a product' })
  @ApiOkResponse({ type: SavedProductResponse })
  @ApiBadRequestResponse({ description: 'Validation failed' })
  @ApiNotFoundResponse({
    description: `${PRODUCT_ERRORS.NOT_FOUND} or ${CATEGORY_ERRORS.NOT_FOUND}`,
  })
  @Auth()
  @HttpCode(HttpStatus.OK)
  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: ProductDto) {
    return this.productService.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete a product' })
  @ApiNoContentResponse({ description: 'Product deleted' })
  @ApiNotFoundResponse({ description: PRODUCT_ERRORS.NOT_FOUND })
  @Auth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.productService.delete(id);
  }
}
