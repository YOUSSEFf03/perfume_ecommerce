import { Injectable, Logger } from '@nestjs/common';
import { CloudinaryService } from './cloudinary.service';

const PRODUCT_IMAGE_FOLDER = 'quickchic/products';
const SITE_IMAGE_FOLDER = 'quickchic/site';

@Injectable()
export class UploadsService {
  private readonly logger = new Logger(UploadsService.name);

  constructor(private readonly cloudinary: CloudinaryService) {}

  uploadProductImage(file: Express.Multer.File) {
    return this.cloudinary.uploadImage(file.buffer, PRODUCT_IMAGE_FOLDER);
  }

  uploadSiteImage(file: Express.Multer.File) {
    return this.cloudinary.uploadImage(file.buffer, SITE_IMAGE_FOLDER);
  }

  /** `publicId` is the Cloudinary public id saved alongside the image's URL. */
  async deleteImage(publicId: string | null | undefined): Promise<void> {
    if (!publicId) return;
    try {
      await this.cloudinary.deleteImage(publicId);
    } catch (error) {
      this.logger.warn(`Could not delete Cloudinary image "${publicId}": ${(error as Error).message}`);
    }
  }
}
