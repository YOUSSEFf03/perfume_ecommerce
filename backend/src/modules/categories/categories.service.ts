import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { isUniqueConstraintError } from '../../common/prisma-errors';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const categories = await this.prisma.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: { select: { products: { where: { active: true, deletedAt: null } } } },
      },
    });
    return categories.map(({ _count, ...category }) => ({
      ...category,
      productCount: _count.products,
    }));
  }

  private async findOneOrThrow(id: string) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Category "${id}" not found.`);
    }
    return category;
  }

  async create(dto: CreateCategoryDto) {
    try {
      return await this.prisma.category.create({ data: dto });
    } catch (error) {
      if (isUniqueConstraintError(error)) {
        throw new ConflictException('A category with that name or slug already exists.');
      }
      throw error;
    }
  }

  async update(id: string, dto: UpdateCategoryDto) {
    await this.findOneOrThrow(id);
    try {
      return await this.prisma.category.update({ where: { id }, data: dto });
    } catch (error) {
      if (isUniqueConstraintError(error)) {
        throw new ConflictException('A category with that name or slug already exists.');
      }
      throw error;
    }
  }

  async remove(id: string) {
    await this.findOneOrThrow(id);

    const activeProductCount = await this.prisma.product.count({
      where: { categoryId: id, deletedAt: null },
    });
    if (activeProductCount > 0) {
      throw new ConflictException(
        `Cannot delete category — ${activeProductCount} active product(s) still reference it.`,
      );
    }

    await this.prisma.category.delete({ where: { id } });
    return { success: true };
  }
}
