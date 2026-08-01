/**
 * Frontend-only toggle: true renders the single-page perfume storefront as the
 * homepage (src/components/home/perfume-home-page.tsx). Flip to false to restore
 * the full multi-category homepage — nothing else needs to change. No backend,
 * routing, navigation, or other pages are affected by this flag either way.
 */
export const PERFUME_ONLY_MODE = true;

export const siteConfig = {
  name: "Quick Chic",
  tagline: "Perfume · Makeup · Fashion · Jewelry",
  description:
    "Quick Chic is a luxury showroom for perfumes, makeup, fashion accessories and jewelry. Browse the collection and order directly on WhatsApp.",
  url: "https://quickchic.example",
  email: "hello@quickchic.example",
  social: {
    instagram: "https://www.instagram.com/quick.chic.lb",
    facebook: "https://facebook.com/quickchic",
    tiktok: "https://tiktok.com/@quickchic",
  },
  address: "Zgharta, Lebanon",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Perfumes", href: "/collections/perfume" },
  { label: "Makeup", href: "/collections/makeup" },
  { label: "Fashion", href: "/collections/fashion" },
  { label: "Jewelry", href: "/collections/jewelry" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
