"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SparkleDivider } from "@/components/ui/sparkle-divider";

type Review = { name: string; quote: string };

const DEFAULT_REVIEWS: Review[] = [
  {
    name: "Layla H.",
    quote:
      "Ordered the Rose Élégance parfum on a whim after messaging on WhatsApp — the whole process felt personal, and the scent is stunning. Already planning my next order.",
  },
  {
    name: "Maya K.",
    quote:
      "The gold huggie earrings are even more beautiful in person. Quick replies, easy ordering, and the packaging felt like a proper gift to myself.",
  },
  {
    name: "Sarah A.",
    quote:
      "I love that there's no clunky checkout — just a quick chat and everything is sorted. The Champagne Glow palette is now a permanent part of my routine.",
  },
];

export function Testimonials({ reviews = DEFAULT_REVIEWS }: { reviews?: Review[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-xl text-center"
      >
        <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
          From the Guestbook
        </span>
        <h2 className="heading-luxe mt-4 font-display text-4xl leading-tight text-ink">What Clients Say</h2>
        <SparkleDivider className="mt-6" />
      </motion.div>

      <div className="mx-auto mt-16 max-w-3xl divide-y divide-border border-y border-border">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="flex flex-col gap-4 py-9 sm:flex-row sm:items-start sm:gap-8"
          >
            <div className="flex shrink-0 items-center gap-6 sm:w-40 sm:flex-col sm:items-start sm:gap-3">
              <p className="font-display text-base text-ink">{r.name}</p>
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                ))}
              </div>
            </div>
            <p className="font-serif-display text-lg italic leading-relaxed text-ink/70">
              &ldquo;{r.quote}&rdquo;
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
