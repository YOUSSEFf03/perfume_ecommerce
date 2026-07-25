import { apiFetch } from "./client";
import type { SiteSettings } from "./types";

export function getSiteSettings() {
  return apiFetch<SiteSettings>("site-settings");
}

/** Used only if the API is unreachable, so the site chrome (nav/footer/WhatsApp CTAs) still renders. */
export const FALLBACK_SITE_SETTINGS: SiteSettings = {
  id: 1,
  heroTitle: "Luxury That Completes Your Style",
  heroSubtitle:
    "A private edit of rare fragrances, soft-focus color and hand-finished gold — each piece chosen for how it makes you feel, not just how it looks.",
  heroImagePath: null,
  whatsappNumber: "961XXXXXXXX",
  browseCollectionText: "Browse Collection",
  updatedAt: new Date(0).toISOString(),
};
