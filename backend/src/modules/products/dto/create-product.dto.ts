import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString, Min, MaxLength, MinLength } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Rose Élégance Eau de Parfum' })
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  name: string;

  @ApiProperty({ example: 'Damask rose absolute, softened with white musk.' })
  @IsString()
  @MinLength(2)
  description: string;

  @ApiProperty({ example: 89.99, description: 'Price in the storefront currency.' })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ description: 'Category id to attach this product to.' })
  @IsString()
  categoryId: string;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  featured?: boolean = false;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  active?: boolean = true;
}
