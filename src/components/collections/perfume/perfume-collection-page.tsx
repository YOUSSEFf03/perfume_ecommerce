import type { Category, Product } from "@/lib/api/types";
import { CategoryQuickNav } from "@/components/collections/category-quick-nav";
import { ShopCollection, type ShopFilter } from "@/components/collections/shop-collection";
import { PerfumeHero } from "./perfume-hero";
import { PerfumeTips } from "./perfume-tips";
import { PerfumeConnect } from "./perfume-connect";

const SCENT_FILTERS: ShopFilter[] = [
  { label: "Warm & Amber", bucket: 0 },
  { label: "Fresh & Green", bucket: 1 },
  { label: "Floral & Bright", bucket: 2 },
];

export function PerfumeCollectionPage({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  return (
    <div className="bg-ivory">
      <PerfumeHero />

      <CategoryQuickNav categories={categories} activeSlug="perfume" />

      <ShopCollection
        products={products}
        variant="apothecary"
        eyebrow="The Full Edit"
        title="Choose Your Scent"
        description="Every fragrance in the showroom, in one place — filter by mood, or search for something specific."
        filters={SCENT_FILTERS}
      />

      <PerfumeTips />
      <PerfumeConnect />
    </div>
  );
}
