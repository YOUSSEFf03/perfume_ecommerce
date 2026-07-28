"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { VitrineFrame } from "@/components/ui/vitrine-frame";
import { cn } from "@/lib/utils";

const DEFAULT_PARAGRAPHS = [
  "Quick Chic began in Beirut with a simple belief: luxury shouldn't feel distant. We hand-select fragrances, makeup, accessories and jewelry from across the world's most refined ateliers, then carry them into our own showroom — no crowded aisles, no impersonal checkout.",
  "Every piece in the cabinet is chosen for its craftsmanship and character. When something catches your eye, we're one message away on WhatsApp to help you make it yours.",
];

const DEFAULT_STATS: [string, string][] = [
  ["150+", "Curated Pieces"],
  ["4", "Signature Cases"],
  ["1:1", "Personal Service"],
];

export function About({
  eyebrow = "About Quick Chic",
  title = "Beauty, Chosen With Care",
  paragraphs = DEFAULT_PARAGRAPHS,
  stats = DEFAULT_STATS,
}: {
  eyebrow?: string;
  title?: string;
  paragraphs?: string[];
  stats?: [string, string][];
}) {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1"
        >
          <VitrineFrame className="aspect-[4/5]" dark>
            <Image
              src="/images/our-story.png"
              alt="Quick Chic — a curated still life of fragrance, jewelry and the QC monogram"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </VitrineFrame>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2"
        >
          <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
            {eyebrow}
          </span>
          <h2 className="heading-luxe mt-4 font-display text-4xl leading-tight text-ink">
            {title}
          </h2>
          <SparkleDivider className="my-6 justify-start" />
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className={cn("text-[15px] leading-relaxed text-muted-foreground", i > 0 && "mt-4")}
            >
              {p}
            </p>
          ))}
          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {stats.map(([stat, label]) => (
              <div key={label}>
                <p className="font-display text-2xl text-gold-dark">{stat}</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
