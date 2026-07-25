"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FashionHeroVisual } from "./fashion-hero-visual";

export function FashionHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section ref={containerRef} className="relative overflow-hidden border-b border-border bg-beige/30">
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-14 lg:grid-cols-12 lg:gap-6 lg:px-10 lg:pb-0 lg:pt-16">
        {/* vertical magazine spine label */}
        <div className="hidden lg:col-span-1 lg:flex lg:h-full lg:items-center lg:justify-center">
          <span className="[writing-mode:vertical-rl] text-[11px] uppercase tracking-[0.4em] text-gold-dark">
            The Editorial Edit
          </span>
        </div>

        {/* headline, overlapping the visual on large screens */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 lg:col-span-6 lg:pr-0"
        >
          <span className="text-[11px] uppercase tracking-[0.34em] text-gold-dark">
            Issue No. 01 — Fashion
          </span>
          <h1 className="heading-luxe mt-5 font-display text-[3.2rem] leading-[0.95] text-ink sm:text-7xl lg:text-[5.5rem] lg:-mr-16">
            Draped,
            <br />
            Not Decided
          </h1>
          <p className="mt-7 max-w-sm text-[15px] leading-[1.75] text-muted-foreground">
            Accessories built around silhouette and fabric, not the season&apos;s noise. Pieces that
            finish an outfit rather than compete with it.
          </p>
          <a
            href="#shop"
            className="btn-elevate btn-elevate-light group mt-9 inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.18em] text-ivory hover:bg-gold-dark"
          >
            Shop the Edit
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* fabric visual, overlapped by the headline above on large screens */}
        <motion.div style={{ y: parallax }} className="lg:col-span-5">
          <FashionHeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
