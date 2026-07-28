import type { Product } from "@/lib/api/types";
import { Hero } from "@/components/sections/hero";
import { PerfumeTips } from "@/components/collections/perfume/perfume-tips";
import { ProductGallery } from "@/components/sections/product-gallery";
import { ShopCollection } from "@/components/collections/shop-collection";
import { About } from "@/components/sections/about";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { PerfumeFAQ } from "@/components/home/perfume-faq";
import { StayInTouch } from "@/components/home/stay-in-touch";

const ABOUT_PARAGRAPHS = [
  "Quick Chic began in Beirut with a simple belief: a fragrance should feel personal, not picked off a shelf. We hand-select each eau de parfum and mist from ateliers that still care about how a scent lingers — not just how the bottle photographs.",
  "Every fragrance in the edit is chosen for its character, not its packaging. When something catches your eye, we're one message away on WhatsApp to help you make it yours.",
];

const ABOUT_STATS: [string, string][] = [
  ["A Few", "Fragrances, Not Aisles"],
  ["1:1", "Personal Service"],
  ["Beirut", "By Appointment, on WhatsApp"],
];

const PERFUME_REVIEWS = [
  {
    name: "Layla H.",
    quote:
      "Ordered the Rose Élégance parfum on a whim after messaging on WhatsApp — the whole process felt personal, and the scent is stunning. Already planning my next order.",
  },
  {
    name: "Maya K.",
    quote:
      "The mist they suggested when I said I wanted something warmer for winter was exactly right — better than anything I'd have picked out myself in a store.",
  },
  {
    name: "Sarah A.",
    quote:
      "No clunky checkout, just a quick chat and it's sorted. My bottle arrived exactly as described, and I already know what I'm asking about next.",
  },
];

/**
 * The perfume-only homepage rendered when PERFUME_ONLY_MODE is on (see site-config.ts).
 * The hero is the site's existing, unmodified `Hero` — kept locked so the brand's first
 * impression doesn't change; everything below it is the perfume-only redesign.
 * "Featured" reflects a real editorial flag; "New Arrivals" and "Luxury Collection" are
 * real derived slices (createdAt / price) rather than fabricated categories, and are only
 * shown once there's enough inventory (>4 products) for a curated subset to mean anything
 * distinct from the full edit below it.
 */
export function PerfumeHomePage({ products }: { products: Product[] }) {
  const featured = products.filter((p) => p.featured);
  const showCuratedRows = products.length > 4;
  const newArrivals = showCuratedRows
    ? [...products]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 4)
    : [];
  const luxury = showCuratedRows ? [...products].sort((a, b) => b.price - a.price).slice(0, 4) : [];

  return (
    <div className="bg-ivory">
      {/* Locked: the site's original hero, unchanged, so returning visitors still recognise the brand. */}
      <Hero />

      {featured.length > 0 && (
        <ProductGallery
          products={featured}
          eyebrow="Editor's Picks"
          title="The Signature Edit"
          showViewAllLink={false}
        />
      )}

      {newArrivals.length > 0 && (
        <ProductGallery
          products={newArrivals}
          eyebrow="Just In"
          title="New Arrivals"
          showViewAllLink={false}
        />
      )}

      {luxury.length > 0 && (
        <ProductGallery
          products={luxury}
          eyebrow="The Upper Shelf"
          title="Luxury Collection"
          showViewAllLink={false}
        />
      )}

      <ShopCollection
        products={products}
        variant="apothecary"
        eyebrow="The Full Edit"
        title="Choose Your Scent"
        description="Every fragrance in the showroom, in one place — search for something specific."
      />

      <PerfumeTips />

      <About
        eyebrow="About Our Perfumes"
        title="Scent, Chosen With Care"
        paragraphs={ABOUT_PARAGRAPHS}
        stats={ABOUT_STATS}
      />

      <Testimonials reviews={PERFUME_REVIEWS} />

      <PerfumeFAQ />

      <StayInTouch />

      <Contact />
    </div>
  );
}
