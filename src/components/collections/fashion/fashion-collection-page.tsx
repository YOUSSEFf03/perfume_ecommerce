import type { Category, Product } from "@/lib/api/types";
import { CategoryQuickNav } from "@/components/collections/category-quick-nav";
import { CollectionConnect } from "@/components/collections/collection-connect";
import { ShopCollection } from "@/components/collections/shop-collection";
import { FashionHero } from "./fashion-hero";
import { FashionEditorialBanner } from "./fashion-editorial-banner";

export function FashionCollectionPage({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  return (
    <div className="bg-ivory">
      <FashionHero />

      <CategoryQuickNav categories={categories} activeSlug="fashion" />

      <ShopCollection
        products={products}
        variant="magazine"
        eyebrow="The Full Edit"
        title="Shop the Collection"
        description="Every accessory in the edit, in one place — search or sort to find what you're after."
      />

      <FashionEditorialBanner />

      <CollectionConnect
        eyebrow="Stay in the Conversation"
        title="Looking for a Specific Piece?"
        description="Tell us the occasion or the look you're building toward — we'll help you put it together."
      />
    </div>
  );
}
