import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CategoryService } from './category.service.js';
import { Auth } from '../auth/auth.decorators.js';
import {
  ApiBadRequestResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CATEGORY_ERRORS } from '../constants/error-messages.constants.js';
import { CategoryDto, CategoryResponse } from './dto/category.dto.js';

@ApiTags('Category')
@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @ApiOperation({ summary: 'Get all categories' })
  @ApiOkResponse({ type: [CategoryResponse] })
  @Get()
  async getAll() {
    const categories = await this.categoryService.getAll();

    return categories.map((category) => new CategoryResponse(category));
  }

  @ApiOperation({ summary: 'Get a category by id' })
  @ApiOkResponse({ type: CategoryResponse })
  @ApiNotFoundResponse({ description: CATEGORY_ERRORS.NOT_FOUND })
  @Get('by-id/:id')
  async getById(@Param('id') id: string) {
    const category = await this.categoryService.getById(id);

    return new CategoryResponse(category);
  }

  @ApiOperation({ summary: 'Get a category by slug' })
  @ApiOkResponse({ type: CategoryResponse })
  @ApiNotFoundResponse({ description: CATEGORY_ERRORS.NOT_FOUND })
  @Get('by-slug/:slug')
  async getBySlug(@Param('slug') slug: string) {
    const category = await this.categoryService.getBySlug(slug);

    return new CategoryResponse(category);
  }

  @ApiOperation({ summary: 'Create a category' })
  @ApiOkResponse({ type: CategoryResponse })
  @ApiBadRequestResponse({ description: 'Validation failed' })
  @Auth()
  @HttpCode(HttpStatus.OK)
  @Post()
  async create(@Body() dto: CategoryDto) {
    const category = await this.categoryService.create(dto);

    return new CategoryResponse(category);
  }

  @ApiOperation({ summary: 'Update a category' })
  @ApiOkResponse({ type: CategoryResponse })
  @ApiBadRequestResponse({ description: 'Validation failed' })
  @ApiNotFoundResponse({ description: CATEGORY_ERRORS.NOT_FOUND })
  @Auth()
  @HttpCode(HttpStatus.OK)
  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: CategoryDto) {
    const category = await this.categoryService.update(id, dto);

    return new CategoryResponse(category);
  }

  @ApiOperation({ summary: 'Delete a category' })
  @ApiNoContentResponse({ description: 'Category deleted' })
  @ApiNotFoundResponse({ description: CATEGORY_ERRORS.NOT_FOUND })
  @Auth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.categoryService.delete(id);
  }
}
