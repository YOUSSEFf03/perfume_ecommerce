"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { VitrineFrame } from "@/components/ui/vitrine-frame";
import { ProductArt } from "@/components/product/product-art";
import { getCategoryFrench } from "@/lib/category-content";
import { toRomanNumeral } from "@/lib/utils";

const CASES = [
  { slug: "perfume", name: "Perfume" },
  { slug: "jewelry", name: "Jewelry" },
  { slug: "makeup", name: "Makeup" },
  { slug: "fashion", name: "Fashion" },
] as const;

/** The hero's glass case — a slow crossfade through the four counters, seen as if through the vitrine glass. */
export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setActive((i) => (i + 1) % CASES.length), 3400);
    return () => clearInterval(id);
  }, [reduceMotion]);

  const current = CASES[active];

  return (
    <VitrineFrame
      numeral={toRomanNumeral(active)}
      label={getCategoryFrench(current.slug)}
      className="relative aspect-[4/5] w-full max-w-md shadow-[0_50px_110px_-40px_rgba(0,0,0,0.6)]"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.slug}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <ProductArt category={current.slug} className="h-full w-full opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/10 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-6">
        <p className="font-display text-2xl text-ivory">{current.name}</p>
        <div className="flex gap-1.5">
          {CASES.map((c, i) => (
            <span
              key={c.slug}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === active ? "w-5 bg-gold" : "w-1.5 bg-ivory/30"
              }`}
            />
          ))}
        </div>
      </div>
    </VitrineFrame>
  );
}
