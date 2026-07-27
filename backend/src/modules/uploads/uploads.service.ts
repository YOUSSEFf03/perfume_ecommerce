import { Injectable, Logger } from '@nestjs/common';
import { SupabaseStorageService } from './supabase-storage.service';

const PRODUCT_IMAGE_FOLDER = 'products';
const SITE_IMAGE_FOLDER = 'site';

@Injectable()
export class UploadsService {
  private readonly logger = new Logger(UploadsService.name);

  constructor(private readonly storage: SupabaseStorageService) {}

  uploadProductImage(file: Express.Multer.File) {
    return this.storage.uploadImage(file.buffer, PRODUCT_IMAGE_FOLDER, file.originalname, file.mimetype);
  }

  uploadSiteImage(file: Express.Multer.File) {
    return this.storage.uploadImage(file.buffer, SITE_IMAGE_FOLDER, file.originalname, file.mimetype);
  }

  /** `key` is the Supabase Storage object key saved alongside the image's public URL. */
  async deleteImage(key: string | null | undefined): Promise<void> {
    if (!key) return;
    try {
      await this.storage.deleteImage(key);
    } catch (error) {
      this.logger.warn(`Could not delete Supabase Storage image "${key}": ${(error as Error).message}`);
    }
  }
}
