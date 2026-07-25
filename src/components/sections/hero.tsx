"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { generalInquiryLink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/lib/site-settings-context";
import { siteConfig } from "@/lib/site-config";
import { HeroShowcase } from "@/components/sections/hero-showcase";

export function Hero() {
  const { heroTitle, heroSubtitle, whatsappNumber, browseCollectionText } = useSiteSettings();
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ink">
      {/* The showroom light switching on */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-1/2 top-0 h-[640px] w-[900px] -translate-x-1/2 rounded-full bg-gold/[0.14] blur-[140px]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/30 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 pb-20 pt-16 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.34em] text-gold-light">
              Parfum · Maquillage · Mode · Joaillerie
            </span>
          </motion.div>

          <h1 className="heading-luxe mt-7 font-display text-[2.75rem] leading-[1.05] text-ivory text-balance sm:text-6xl lg:text-[4.4rem]">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {heroTitle}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-[26rem] text-[15.5px] leading-[1.75] text-ivory/60"
          >
            {heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-11 flex flex-wrap items-center gap-5"
          >
            <Link
              href="/collections"
              className="btn-elevate btn-elevate-light group inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-4 text-[12px] uppercase tracking-[0.18em] text-ink hover:bg-gold-light"
            >
              {browseCollectionText}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={generalInquiryLink(whatsappNumber, siteConfig.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-elevate group inline-flex items-center gap-2.5 rounded-full border border-ivory/20 px-8 py-4 text-[12px] uppercase tracking-[0.18em] text-ivory hover:border-gold hover:text-gold-light"
            >
              <MessageCircle className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110" />
              Message the Showroom
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-14 font-serif-display text-sm italic text-ivory/40"
          >
            By appointment, on WhatsApp — Beirut
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <HeroShowcase />
        </motion.div>
      </div>
    </section>
  );
}
