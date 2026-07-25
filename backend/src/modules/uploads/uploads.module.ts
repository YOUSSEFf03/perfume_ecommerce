import { Module } from '@nestjs/common';
import { R2Service } from './r2.service';
import { UploadsService } from './uploads.service';

@Module({
  providers: [R2Service, UploadsService],
  exports: [UploadsService],
})
export class UploadsModule {}
