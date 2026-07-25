"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { cn } from "@/lib/utils";

/**
 * Shared section wrapper for collection pages — extracted from the identical
 * pattern in about.tsx / testimonials.tsx / categories.tsx (container, eyebrow,
 * heading, SparkleDivider, whileInView reveal) so bespoke category sections
 * don't re-implement this scaffolding by hand.
 */
export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  tone,
  dark = false,
  glow = true,
  className,
  headerClassName,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  tone?: "gold" | "ivory";
  /** Dark luxurious background (ink), for e.g. the Jewelry page — swaps heading/eyebrow/description colors for contrast. */
  dark?: boolean;
  glow?: boolean;
  className?: string;
  headerClassName?: string;
  children: ReactNode;
}) {
  const resolvedTone = tone ?? (dark ? "ivory" : "gold");

  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28",
        dark && "bg-ink",
        className,
      )}
    >
      {glow && (
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-[110px]" />
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className={cn(
          align === "center" ? "mx-auto max-w-xl text-center" : "max-w-xl",
          headerClassName,
        )}
      >
        <span className={cn("text-[11px] uppercase tracking-[0.35em]", dark ? "text-gold-light" : "text-gold-dark")}>
          {eyebrow}
        </span>
        <h2 className={cn("heading-luxe mt-4 font-display text-4xl leading-tight", dark ? "text-ivory" : "text-ink")}>
          {title}
        </h2>
        <SparkleDivider tone={resolvedTone} className={align === "center" ? "mt-6" : "mt-6 justify-start"} />
        {description && (
          <p className={cn("mt-6 text-[15px] leading-relaxed", dark ? "text-ivory/70" : "text-muted-foreground")}>
            {description}
          </p>
        )}
      </motion.div>

      <div className="relative mt-14">{children}</div>
    </section>
  );
}
