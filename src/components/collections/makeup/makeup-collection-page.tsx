import type { Category, Product } from "@/lib/api/types";
import { CategoryQuickNav } from "@/components/collections/category-quick-nav";
import { CollectionConnect } from "@/components/collections/collection-connect";
import { ShopCollection, type ShopFilter } from "@/components/collections/shop-collection";
import { MakeupHero } from "./makeup-hero";
import { MakeupTips } from "./makeup-tips";

const FOCUS_FILTERS: ShopFilter[] = [
  { label: "Face", bucket: 0 },
  { label: "Eyes", bucket: 1 },
  { label: "Lips", bucket: 2 },
];

export function MakeupCollectionPage({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  return (
    <div className="bg-ivory">
      <MakeupHero />

      <CategoryQuickNav categories={categories} activeSlug="makeup" />

      <ShopCollection
        products={products}
        variant="beauty"
        eyebrow="The Full Edit"
        title="Shop the Collection"
        description="Every piece in the beauty edit, in one place — filter by focus, or search for something specific."
        filters={FOCUS_FILTERS}
      />

      <MakeupTips />

      <CollectionConnect
        eyebrow="Stay in the Conversation"
        title="Need Help Finding Your Shade?"
        description="Tell us your skin tone, undertone or the look you're after — we'll help you find the right match, no guesswork."
      />
    </div>
  );
}
