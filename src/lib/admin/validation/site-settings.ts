import { z } from "zod";

export const siteSettingsSchema = z.object({
  heroTitle: z.string().min(1, "Hero title is required.").max(200, "Hero title is too long."),
  heroSubtitle: z.string().min(1, "Hero subtitle is required.").max(500, "Hero subtitle is too long."),
  whatsappNumber: z
    .string()
    .min(1, "WhatsApp number is required.")
    .max(20, "WhatsApp number is too long.")
    .regex(/^\d+$/, "Digits only, no + or leading zeros (E.164 without the plus sign)."),
  browseCollectionText: z.string().min(1, "Button text is required.").max(60, "Button text is too long."),
});
export type SiteSettingsFormValues = z.infer<typeof siteSettingsSchema>;
