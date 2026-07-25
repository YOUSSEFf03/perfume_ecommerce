"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Category, Product } from "@/lib/api/types";
import { ProductGrid } from "@/components/product/product-grid";

export function CollectionsBrowser({
  categories,
  currentSlug,
  products,
}: {
  categories: Category[];
  currentSlug: string;
  products: Product[];
}) {
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/collections/${category.slug}`}
            className={cn(
              "relative rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] transition-colors",
              category.slug === currentSlug
                ? "bg-ink text-ivory"
                : "border border-ink/15 text-ink/70 hover:border-gold hover:text-gold-dark"
            )}
          >
            {category.name}
          </Link>
        ))}
      </div>

      <motion.div
        key={currentSlug}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-12"
      >
        <ProductGrid products={products} />
      </motion.div>
    </div>
  );
}
