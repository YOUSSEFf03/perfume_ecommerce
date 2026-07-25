import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Paginated, PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { PrismaService } from '../../database/prisma.service';
import { UploadsService } from '../uploads/uploads.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ReorderImagesDto } from './dto/reorder-images.dto';

const PRODUCT_INCLUDE = {
  category: true,
  images: { orderBy: { position: 'asc' as const } },
};

interface FindManyOptions {
  includeInactive?: boolean;
  forceFeatured?: boolean;
}

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploads: UploadsService,
  ) {}

  private async resolveCategoryId(slug: string): Promise<string | undefined> {
    const category = await this.prisma.category.findUnique({ where: { slug } });
    return category?.id;
  }

  async findAll(query: PaginationQueryDto, options: FindManyOptions = {}): Promise<Paginated<unknown>> {
    const { page, limit, search, category, featured } = query;
    const { includeInactive = false, forceFeatured = false } = options;

    const where: Prisma.ProductWhereInput = {
      deletedAt: null,
      ...(includeInactive ? {} : { active: true }),
      ...(forceFeatured ? { featured: true } : featured !== undefined ? { featured } : {}),
      ...(search ? { name: { contains: search, mode: 'insensitive' } } : {}),
    };

    if (category) {
      const categoryId = await this.resolveCategoryId(category);
      if (!categoryId) {
        return { data: [], meta: { total: 0, page, limit, totalPages: 0 } };
      }
      where.categoryId = categoryId;
    }

    const [data, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        include: PRODUCT_INCLUDE,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async findOne(id: string, options: FindManyOptions = {}) {
    const product = await this.prisma.product.findFirst({
      where: {
        id,
        deletedAt: null,
        ...(options.includeInactive ? {} : { active: true }),
      },
      include: PRODUCT_INCLUDE,
    });
    if (!product) {
      throw new NotFoundException(`Product "${id}" not found.`);
    }
    return product;
  }

  private async assertCategoryExists(categoryId: string) {
    const category = await this.prisma.category.findUnique({ where: { id: categoryId } });
    if (!category) {
      throw new BadRequestException(`Category "${categoryId}" does not exist.`);
    }
  }

  async create(dto: CreateProductDto) {
    await this.assertCategoryExists(dto.categoryId);
    return this.prisma.product.create({ data: dto, include: PRODUCT_INCLUDE });
  }

  private async assertActiveProductExists(id: string) {
    const product = await this.prisma.product.findFirst({ where: { id, deletedAt: null } });
    if (!product) {
      throw new NotFoundException(`Product "${id}" not found.`);
    }
    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    await this.assertActiveProductExists(id);
    if (dto.categoryId) {
      await this.assertCategoryExists(dto.categoryId);
    }
    return this.prisma.product.update({ where: { id }, data: dto, include: PRODUCT_INCLUDE });
  }

  async remove(id: string) {
    await this.assertActiveProductExists(id);
    await this.prisma.product.update({ where: { id }, data: { deletedAt: new Date() } });
    return { success: true };
  }

  async addImage(productId: string, file: Express.Multer.File) {
    await this.assertActiveProductExists(productId);

    const last = await this.prisma.productImage.findFirst({
      where: { productId },
      orderBy: { position: 'desc' },
    });

    const { url, publicId } = await this.uploads.uploadProductImage(file);

    return this.prisma.productImage.create({
      data: {
        productId,
        path: url,
        cloudinaryId: publicId,
        position: (last?.position ?? -1) + 1,
      },
    });
  }

  async removeImage(productId: string, imageId: string) {
    const image = await this.prisma.productImage.findFirst({ where: { id: imageId, productId } });
    if (!image) {
      throw new NotFoundException(`Image "${imageId}" not found on product "${productId}".`);
    }

    await this.prisma.productImage.delete({ where: { id: imageId } });
    await this.uploads.deleteImage(image.cloudinaryId);

    return { success: true };
  }

  async reorderImages(productId: string, dto: ReorderImagesDto) {
    await this.assertActiveProductExists(productId);

    const images = await this.prisma.productImage.findMany({ where: { productId } });
    const existingIds = new Set(images.map((i) => i.id));
    const requestedIds = new Set(dto.order);

    if (existingIds.size !== requestedIds.size || [...existingIds].some((id) => !requestedIds.has(id))) {
      throw new BadRequestException('`order` must contain exactly the ids of every image on this product.');
    }

    await this.prisma.$transaction(
      dto.order.map((imageId, position) =>
        this.prisma.productImage.update({ where: { id: imageId }, data: { position } }),
      ),
    );

    return this.prisma.productImage.findMany({ where: { productId }, orderBy: { position: 'asc' } });
  }
}
