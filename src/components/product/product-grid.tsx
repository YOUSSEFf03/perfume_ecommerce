import type { Product } from "@/lib/api/types";
import { ProductCard, type ProductCardVariant } from "@/components/product/product-card";

export function ProductGrid({
  products,
  variant = "default",
}: {
  products: Product[];
  variant?: ProductCardVariant;
}) {
  if (products.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-muted-foreground">
        No pieces in this collection yet — check back soon.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} variant={variant} />
      ))}
    </div>
  );
}
