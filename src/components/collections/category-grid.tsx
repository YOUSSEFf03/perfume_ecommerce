"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/api/types";
import { getCategoryBlurb, getCategoryFrench } from "@/lib/category-content";
import { ProductArt } from "@/components/product/product-art";
import { VitrineFrame } from "@/components/ui/vitrine-frame";
import { idToArtVariant, toRomanNumeral } from "@/lib/utils";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  if (categories.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-muted-foreground">
        No categories yet — check back soon.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category, i) => (
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: i * 0.08 }}
        >
          <VitrineFrame
            numeral={toRomanNumeral(i)}
            label={getCategoryFrench(category.slug)}
            className="border-gold/20"
          >
            {(() => {
              const comingSoon = category.productCount === 0;
              return (
                <Link href={`/collections/${category.slug}`} className="group/link block">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <ProductArt
                      category={category.slug}
                      variant={idToArtVariant(category.id)}
                      className={`h-full w-full scale-110 transition-transform duration-700 ease-out ${
                        comingSoon ? "grayscale" : "group-hover/link:scale-125"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/10 to-transparent" />
                    {comingSoon && (
                      <span className="absolute right-5 top-5 rounded-full border border-ivory/30 bg-ink-deep/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ivory/80">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-display text-xl text-ivory">{category.name}</h3>
                        <p className="mt-1 max-w-[16rem] text-xs leading-relaxed text-ivory/70">
                          {comingSoon ? "New pieces are on their way." : getCategoryBlurb(category.slug, category.name)}
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-transform duration-500 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 group-hover/link:border-gold group-hover/link:text-gold-light">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })()}
          </VitrineFrame>
        </motion.div>
      ))}
    </div>
  );
}
