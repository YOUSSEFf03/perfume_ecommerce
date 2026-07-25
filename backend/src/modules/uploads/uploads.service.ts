import { Injectable, Logger } from '@nestjs/common';
import { R2Service } from './r2.service';

const PRODUCT_IMAGE_FOLDER = 'products';
const SITE_IMAGE_FOLDER = 'site';

@Injectable()
export class UploadsService {
  private readonly logger = new Logger(UploadsService.name);

  constructor(private readonly r2: R2Service) {}

  uploadProductImage(file: Express.Multer.File) {
    return this.r2.uploadImage(file.buffer, PRODUCT_IMAGE_FOLDER, file.originalname, file.mimetype);
  }

  uploadSiteImage(file: Express.Multer.File) {
    return this.r2.uploadImage(file.buffer, SITE_IMAGE_FOLDER, file.originalname, file.mimetype);
  }

  /** `key` is the R2 object key saved alongside the image's public URL. */
  async deleteImage(key: string | null | undefined): Promise<void> {
    if (!key) return;
    try {
      await this.r2.deleteImage(key);
    } catch (error) {
      this.logger.warn(`Could not delete R2 image "${key}": ${(error as Error).message}`);
    }
  }
}
