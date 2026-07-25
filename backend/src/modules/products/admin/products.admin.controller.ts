import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { productImageMulterOptions } from '../../uploads/multer.config';
import { CreateProductDto } from '../dto/create-product.dto';
import { ReorderImagesDto } from '../dto/reorder-images.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { ProductsService } from '../products.service';

@ApiTags('admin/products')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('admin/products')
export class ProductsAdminController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'List all products, including inactive ones.' })
  findAll(@Query() query: PaginationQueryDto) {
    return this.productsService.findAll(query, { includeInactive: true });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a product by id, including inactive ones.' })
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id, { includeInactive: true });
  }

  @Post()
  @ApiOperation({ summary: 'Create a product.' })
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a product.' })
  update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft-delete a product.' })
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }

  @Post(':id/images')
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload an image for a product (field name: "file").' })
  @UseInterceptors(FileInterceptor('file', productImageMulterOptions))
  addImage(@Param('id') id: string, @UploadedFile() file: Express.Multer.File) {
    return this.productsService.addImage(id, file);
  }

  @Delete(':id/images/:imageId')
  @ApiOperation({ summary: 'Delete a product image.' })
  removeImage(@Param('id') id: string, @Param('imageId') imageId: string) {
    return this.productsService.removeImage(id, imageId);
  }

  @Patch(':id/images/reorder')
  @ApiOperation({ summary: 'Reorder a product\'s images.' })
  reorderImages(@Param('id') id: string, @Body() dto: ReorderImagesDto) {
    return this.productsService.reorderImages(id, dto);
  }
}
