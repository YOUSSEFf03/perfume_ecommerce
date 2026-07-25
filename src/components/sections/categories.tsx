"use client";

import { motion } from "framer-motion";
import type { Category } from "@/lib/api/types";
import { CategoryGrid } from "@/components/collections/category-grid";
import { SparkleDivider } from "@/components/ui/sparkle-divider";

export function Categories({ categories }: { categories: Category[] }) {
  return (
    <section className="relative overflow-hidden bg-ink-deep py-20 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gold/[0.08] blur-[110px]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-xl text-center"
        >
          <span className="text-[11px] uppercase tracking-[0.35em] text-gold-light">
            The Cabinet
          </span>
          <h2 className="heading-luxe mt-4 font-display text-4xl leading-tight text-ivory">
            Every Case Has Its Own Standard
          </h2>
          <SparkleDivider className="mt-6" tone="ivory" />
        </motion.div>

        <div className="mt-14">
          <CategoryGrid categories={categories} />
        </div>
      </div>
    </section>
  );
}
