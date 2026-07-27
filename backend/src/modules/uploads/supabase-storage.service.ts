import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';
import { extname } from 'path';
import ws from 'ws';

export interface StorageUploadResult {
  url: string;
  key: string;
}

@Injectable()
export class SupabaseStorageService {
  private readonly client: SupabaseClient;
  private readonly bucket: string;
  private readonly publicUrlBase: string;

  constructor(configService: ConfigService) {
    const supabaseUrl = configService.getOrThrow<string>('SUPABASE_URL').replace(/\/+$/, '');
    this.bucket = configService.getOrThrow<string>('SUPABASE_STORAGE_BUCKET');
    this.publicUrlBase = `${supabaseUrl}/storage/v1/object/public/${this.bucket}`;

    this.client = createClient(supabaseUrl, configService.getOrThrow<string>('SUPABASE_SERVICE_ROLE_KEY'), {
      auth: { persistSession: false },
      // Node 20 has no global WebSocket; supabase-js's Realtime client (unused
      // here — we only touch Storage) still constructs one and throws without it.
      realtime: { transport: ws as never },
    });
  }

  async uploadImage(buffer: Buffer, folder: string, originalName: string, contentType: string): Promise<StorageUploadResult> {
    const key = `${folder}/${randomUUID()}${extname(originalName).toLowerCase()}`;

    const { error } = await this.client.storage.from(this.bucket).upload(key, buffer, {
      contentType,
      upsert: false,
    });
    if (error) throw error;

    return { url: `${this.publicUrlBase}/${key}`, key };
  }

  async deleteImage(key: string): Promise<void> {
    const { error } = await this.client.storage.from(this.bucket).remove([key]);
    if (error) throw error;
  }
}
