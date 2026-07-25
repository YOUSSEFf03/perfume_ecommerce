"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The showroom's signature display case: brass corner brackets and a light sheen
 * that tracks the cursor, as if catching the glass. Used for the hero, every
 * category case, and the featured counter — the one repeated motif on the page.
 */
export function VitrineFrame({
  children,
  className,
  numeral,
  label,
  dark = true,
}: {
  children: ReactNode;
  className?: string;
  numeral?: string;
  label?: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const sx = useSpring(mx, { stiffness: 120, damping: 22 });
  const sy = useSpring(my, { stiffness: 120, damping: 22 });
  const sheen = useMotionTemplate`radial-gradient(480px circle at ${sx}% ${sy}%, rgba(247,240,225,0.16), transparent 62%)`;

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border",
        dark ? "border-gold/25 bg-ink-deep" : "border-ink/10 bg-card",
        className
      )}
    >
      <span className="pointer-events-none absolute left-3 top-3 z-10 h-4 w-4 border-l border-t border-gold/50" />
      <span className="pointer-events-none absolute right-3 top-3 z-10 h-4 w-4 border-r border-t border-gold/50" />
      <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-4 w-4 border-b border-l border-gold/50" />
      <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-4 w-4 border-b border-r border-gold/50" />

      {(numeral || label) && (
        <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-baseline gap-2">
          {numeral && (
            <span className="font-serif-display text-base italic text-gold-light">{numeral}</span>
          )}
          {label && (
            <span className="text-[10px] uppercase tracking-[0.28em] text-gold-light/85">
              {label}
            </span>
          )}
        </div>
      )}

      <motion.div
        aria-hidden
        style={{ background: sheen }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      {children}
    </div>
  );
}
