import { BadRequestException } from '@nestjs/common';
import { memoryStorage } from 'multer';

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE_BYTES = Number(process.env.UPLOAD_MAX_FILE_SIZE_BYTES) || 5 * 1024 * 1024;

function createImageMulterOptions() {
  return {
    storage: memoryStorage(),
    fileFilter: (
      _req: unknown,
      file: Express.Multer.File,
      callback: (error: Error | null, acceptFile: boolean) => void,
    ) => {
      if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
        callback(new BadRequestException('Only JPEG, PNG or WEBP images are allowed.'), false);
        return;
      }
      callback(null, true);
    },
    limits: { fileSize: MAX_FILE_SIZE_BYTES },
  };
}

export const productImageMulterOptions = createImageMulterOptions();
export const siteImageMulterOptions = createImageMulterOptions();
