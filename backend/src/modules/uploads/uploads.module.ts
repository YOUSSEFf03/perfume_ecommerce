import { Module } from '@nestjs/common';
import { SupabaseStorageService } from './supabase-storage.service';
import { UploadsService } from './uploads.service';

@Module({
  providers: [SupabaseStorageService, UploadsService],
  exports: [UploadsService],
})
export class UploadsModule {}
