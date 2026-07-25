import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { UploadsService } from '../uploads/uploads.service';
import { UpdateSiteSettingsDto } from './dto/update-site-settings.dto';

const SITE_SETTINGS_ID = 1;

@Injectable()
export class SiteSettingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploads: UploadsService,
  ) {}

  async get() {
    const settings = await this.prisma.siteSettings.findUnique({
      where: { id: SITE_SETTINGS_ID },
    });
    if (!settings) {
      throw new NotFoundException(
        'Site settings have not been seeded yet — run `npm run prisma:seed`.',
      );
    }
    return settings;
  }

  async update(dto: UpdateSiteSettingsDto) {
    await this.get();
    return this.prisma.siteSettings.update({ where: { id: SITE_SETTINGS_ID }, data: dto });
  }

  async updateHeroImage(file: Express.Multer.File) {
    const current = await this.get();
    const { url, publicId } = await this.uploads.uploadSiteImage(file);
    await this.uploads.deleteImage(current.heroImagePublicId);

    return this.prisma.siteSettings.update({
      where: { id: SITE_SETTINGS_ID },
      data: { heroImagePath: url, heroImagePublicId: publicId },
    });
  }
}
