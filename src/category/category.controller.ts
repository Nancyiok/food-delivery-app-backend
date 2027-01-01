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
import {
  CategoryDto,
  CategoryResponse,
  SavedCategoryResponse,
} from './dto/category.dto.js';

@ApiTags('Category')
@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @ApiOperation({ summary: 'Get all categories' })
  @ApiOkResponse({ type: [CategoryResponse] })
  @Get()
  async getAll() {
    return this.categoryService.getAll();
  }

  @ApiOperation({ summary: 'Get a category by id' })
  @ApiOkResponse({ type: CategoryResponse })
  @ApiNotFoundResponse({ description: CATEGORY_ERRORS.NOT_FOUND })
  @Get('by-id/:id')
  async getById(@Param('id') id: string) {
    return this.categoryService.getById(id);
  }

  @ApiOperation({ summary: 'Get a category by slug' })
  @ApiOkResponse({ type: CategoryResponse })
  @ApiNotFoundResponse({ description: CATEGORY_ERRORS.NOT_FOUND })
  @Get('by-slug/:slug')
  async getBySlug(@Param('slug') slug: string) {
    return this.categoryService.getBySlug(slug);
  }

  @ApiOperation({ summary: 'Create a category' })
  @ApiOkResponse({ type: SavedCategoryResponse })
  @ApiBadRequestResponse({ description: 'Validation failed' })
  @Auth()
  @HttpCode(HttpStatus.OK)
  @Post()
  async create(@Body() dto: CategoryDto) {
    return this.categoryService.create(dto);
  }

  @ApiOperation({ summary: 'Update a category' })
  @ApiOkResponse({ type: SavedCategoryResponse })
  @ApiBadRequestResponse({ description: 'Validation failed' })
  @ApiNotFoundResponse({ description: CATEGORY_ERRORS.NOT_FOUND })
  @Auth()
  @HttpCode(HttpStatus.OK)
  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: CategoryDto) {
    return this.categoryService.update(id, dto);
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
