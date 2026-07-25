import type { SiteSettings } from "@/lib/api/types";
import { adminHttp } from "./http";

export function getSiteSettings() {
  return adminHttp.get<SiteSettings>("site-settings").then((r) => r.data);
}

export interface SiteSettingsInput {
  heroTitle?: string;
  heroSubtitle?: string;
  whatsappNumber?: string;
  browseCollectionText?: string;
}

export function updateSiteSettings(input: SiteSettingsInput) {
  return adminHttp.patch<SiteSettings>("admin/site-settings", input).then((r) => r.data);
}

export function uploadHeroImage(file: File, onProgress?: (percent: number) => void) {
  const formData = new FormData();
  formData.append("file", file);
  return adminHttp
    .post<SiteSettings>("admin/site-settings/hero-image", formData, {
      onUploadProgress: (event) => {
        if (onProgress && event.total) onProgress(Math.round((event.loaded / event.total) * 100));
      },
    })
    .then((r) => r.data);
}
