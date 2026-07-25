import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsString } from 'class-validator';

export class ReorderImagesDto {
  @ApiProperty({
    type: [String],
    description: 'Image ids in the desired display order (must include every image on the product).',
  })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  order: string[];
}
