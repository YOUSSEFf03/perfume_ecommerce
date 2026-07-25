import { Body, Controller, Patch, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { siteImageMulterOptions } from '../../uploads/multer.config';
import { UpdateSiteSettingsDto } from '../dto/update-site-settings.dto';
import { SiteSettingsService } from '../site-settings.service';

@ApiTags('admin/site-settings')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('admin/site-settings')
export class SiteSettingsAdminController {
  constructor(private readonly siteSettingsService: SiteSettingsService) {}

  @Patch()
  @ApiOperation({ summary: 'Update homepage copy (hero title/subtitle, WhatsApp number, button text).' })
  update(@Body() dto: UpdateSiteSettingsDto) {
    return this.siteSettingsService.update(dto);
  }

  @Post('hero-image')
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload a new hero background image (field name: "file").' })
  @UseInterceptors(FileInterceptor('file', siteImageMulterOptions))
  uploadHeroImage(@UploadedFile() file: Express.Multer.File) {
    return this.siteSettingsService.updateHeroImage(file);
  }
}
