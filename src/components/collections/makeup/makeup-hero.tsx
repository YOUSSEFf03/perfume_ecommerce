"use client";

import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { generalInquiryLink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/lib/site-settings-context";
import { siteConfig } from "@/lib/site-config";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { MakeupHeroVisual } from "./makeup-hero-visual";
import { MakeupMotif } from "./makeup-motif";

export function MakeupHero() {
  const { whatsappNumber } = useSiteSettings();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gold-light/10 via-ivory to-beige/40">
      <MakeupMotif />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:pb-24 lg:pt-20">
        <MakeupHeroVisual />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:order-2"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.34em] text-gold-dark">
              Beauty Atelier
            </span>
          </div>

          <h1 className="heading-luxe mt-6 font-display text-[2.5rem] leading-[1.08] text-ink text-balance sm:text-5xl lg:text-[3.6rem]">
            Color, Considered
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-muted-foreground">
            Buildable, blendable, made to sit well on skin — not counter displays chasing trends.
            A small edit of face, eye and lip essentials worth keeping in rotation.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#shop"
              className="btn-elevate btn-elevate-light group inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.18em] text-ivory hover:bg-gold-dark"
            >
              Shop the Edit
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
            </a>
            <a
              href={generalInquiryLink(whatsappNumber, siteConfig.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-elevate group inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-8 py-4 text-[12px] uppercase tracking-[0.18em] text-ink hover:border-gold hover:bg-gold/5 hover:text-gold-dark"
            >
              <MessageCircle className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110" />
              Ask a Question
            </a>
          </div>

          <div className="mt-14 hidden sm:block">
            <SparkleDivider className="justify-start" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
