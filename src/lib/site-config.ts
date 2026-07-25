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
  address: "Beirut, Lebanon",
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
