import type { Category, Product } from "@/lib/api/types";
import { CategoryQuickNav } from "@/components/collections/category-quick-nav";
import { CollectionConnect } from "@/components/collections/collection-connect";
import { ShopCollection } from "@/components/collections/shop-collection";
import { JewelryHero } from "./jewelry-hero";
import { JewelryCraftsmanship } from "./jewelry-craftsmanship";

export function JewelryCollectionPage({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  return (
    <div className="bg-ink">
      <JewelryHero />
      <CategoryQuickNav categories={categories} activeSlug="jewelry" dark />

      <ShopCollection
        products={products}
        variant="jewel"
        dark
        eyebrow="The Full Edit"
        title="Discover the Collection"
        description="Every piece in the cabinet, in one place — search for something specific."
      />

      <JewelryCraftsmanship />

      <CollectionConnect
        eyebrow="Stay in the Conversation"
        title="Looking for Something Specific?"
        description="A gift, a certain metal, a piece you saw and can't find again — tell us and we'll help you track it down."
      />
    </div>
  );
}
