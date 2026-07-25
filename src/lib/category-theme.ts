import { Flower2, Gem, Shirt, Sparkles, type LucideIcon } from "lucide-react";

export interface CategoryTheme {
  /** Eyebrow label used across a category's bespoke page sections. */
  eyebrow: string;
  /** SparkleDivider tone to use throughout the page. */
  tone: "gold" | "ivory";
  icon: LucideIcon;
}

/**
 * Small, non-visual per-category config — colors/labels/icon only. Layout and
 * decorative art stay bespoke per category page rather than being driven
 * through this config; see /collections/perfume for the pattern.
 */
export const categoryThemes: Record<string, CategoryTheme> = {
  perfume: { eyebrow: "Fragrance House", tone: "gold", icon: Flower2 },
  makeup: { eyebrow: "Beauty Atelier", tone: "gold", icon: Sparkles },
  fashion: { eyebrow: "Editorial Edit", tone: "gold", icon: Shirt },
  jewelry: { eyebrow: "Fine Jewelry", tone: "ivory", icon: Gem },
};
