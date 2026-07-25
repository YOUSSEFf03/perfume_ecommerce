"use client";

import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { generalInquiryLink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/lib/site-settings-context";
import { siteConfig } from "@/lib/site-config";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { JewelryHeroVisual } from "./jewelry-hero-visual";
import { JewelryMotif } from "./jewelry-motif";

export function JewelryHero() {
  const { whatsappNumber } = useSiteSettings();

  return (
    <section className="relative overflow-hidden bg-ink">
      <JewelryMotif />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:pb-24 lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.34em] text-gold-light">
              Fine Jewelry
            </span>
          </div>

          <h1 className="heading-luxe mt-6 font-display text-[2.5rem] leading-[1.08] text-ivory text-balance sm:text-5xl lg:text-[3.6rem]">
            Light, Cut to Catch
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-ivory/65">
            Gold vermeil and sterling pieces meant to be worn daily, not saved for occasions.
            Each one chosen for how it catches light, not just how it photographs.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#shop"
              className="btn-elevate group inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-4 text-[12px] uppercase tracking-[0.18em] text-ink hover:bg-gold-light"
            >
              Explore the Collection
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
            </a>
            <a
              href={generalInquiryLink(whatsappNumber, siteConfig.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-elevate group inline-flex items-center gap-2.5 rounded-full border border-ivory/20 px-8 py-4 text-[12px] uppercase tracking-[0.18em] text-ivory hover:border-gold hover:text-gold-light"
            >
              <MessageCircle className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110" />
              Ask a Question
            </a>
          </div>

          <div className="mt-14 hidden sm:block">
            <SparkleDivider className="justify-start" tone="ivory" />
          </div>
        </motion.div>

        <JewelryHeroVisual />
      </div>
    </section>
  );
}
