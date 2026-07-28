import type { Category, Product } from "@/lib/api/types";
import { CategoryQuickNav } from "@/components/collections/category-quick-nav";
import { CollectionConnect } from "@/components/collections/collection-connect";
import { ShopCollection } from "@/components/collections/shop-collection";
import { MakeupHero } from "./makeup-hero";
import { MakeupTips } from "./makeup-tips";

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
        description="Every piece in the beauty edit, in one place — search for something specific."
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
