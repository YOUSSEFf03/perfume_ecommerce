/**
 * Presentational copy for known category slugs. Categories themselves (name, slug, id)
 * always come from the API — this only supplies marketing blurb text the backend
 * doesn't model. Unknown slugs (e.g. a category added later in the admin) fall back
 * to a generic blurb generated from the category name.
 */
const CATEGORY_BLURBS: Record<string, string> = {
  perfume: "Rare accords and long-lasting signature scents.",
  makeup: "Soft-focus color, buildable and beautifully pigmented.",
  fashion: "Refined accessories that finish every look.",
  jewelry: "Delicate gold pieces made to layer and keep.",
};

export function getCategoryBlurb(slug: string, name: string): string {
  return CATEGORY_BLURBS[slug] ?? `Discover our ${name.toLowerCase()} edit.`;
}

/** French case names, in keeping with Beirut's boutique vernacular — a small label under the case number. */
const CATEGORY_FRENCH: Record<string, string> = {
  perfume: "Parfumerie",
  makeup: "Maquillage",
  fashion: "Mode",
  jewelry: "Joaillerie",
};

export function getCategoryFrench(slug: string): string | undefined {
  return CATEGORY_FRENCH[slug];
}
