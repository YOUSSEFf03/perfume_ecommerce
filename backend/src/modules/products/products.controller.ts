import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { ProductsService } from './products.service';

@ApiTags('products')
@Controller()
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('products')
  @ApiOperation({ summary: 'List active products (paginated, searchable, filterable).' })
  findAll(@Query() query: PaginationQueryDto) {
    return this.productsService.findAll(query);
  }

  @Get('featured-products')
  @ApiOperation({ summary: 'List featured, active products.' })
  findFeatured(@Query() query: PaginationQueryDto) {
    return this.productsService.findAll(query, { forceFeatured: true });
  }

  @Get('products/:id')
  @ApiOperation({ summary: 'Get a single active product by id.' })
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }
}
