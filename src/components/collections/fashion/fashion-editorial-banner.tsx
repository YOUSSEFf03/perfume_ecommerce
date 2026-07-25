"use client";

import { motion } from "framer-motion";

export function FashionEditorialBanner() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-20">
      <motion.blockquote
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="border-l-2 border-gold pl-8 sm:pl-12"
      >
        <p className="font-serif-display text-2xl italic leading-snug text-ink sm:text-3xl lg:text-4xl">
          &ldquo;Style is choosing three good pieces and wearing them well —
          not owning forty and wearing none of them twice.&rdquo;
        </p>
        <footer className="mt-6 text-[11px] uppercase tracking-[0.3em] text-gold-dark">
          The Quick Chic Edit
        </footer>
      </motion.blockquote>
    </section>
  );
}
