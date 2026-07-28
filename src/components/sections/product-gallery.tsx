"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/api/types";
import { ProductGrid } from "@/components/product/product-grid";
import { SparkleDivider } from "@/components/ui/sparkle-divider";

export function ProductGallery({
  products,
  eyebrow = "On the Counter Today",
  title = "Currently Available",
  showViewAllLink = true,
}: {
  products: Product[];
  eyebrow?: string;
  title?: string;
  showViewAllLink?: boolean;
}) {
  return (
    <section className="relative bg-ivory py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-xl text-center"
        >
          <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
            {eyebrow}
          </span>
          <h2 className="heading-luxe mt-4 font-display text-4xl leading-tight text-ink">
            {title}
          </h2>
          <SparkleDivider className="mt-6" />
        </motion.div>

        <div className="mt-14">
          <ProductGrid products={products} variant="apothecary" />
        </div>

        {showViewAllLink && (
          <div className="mt-14 flex justify-center">
            <Link
              href="/collections"
              className="btn-elevate group inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-[12px] uppercase tracking-[0.16em] text-ink hover:border-gold hover:bg-gold/5 hover:text-gold-dark"
            >
              View the Full Collection
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
