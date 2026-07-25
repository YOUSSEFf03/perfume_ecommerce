"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const CIRCLES = [
  { cx: 90, cy: 100, r: 70, delay: 0 },
  { cx: 480, cy: 60, r: 46, delay: 0.6 },
  { cx: 500, cy: 380, r: 90, delay: 1.1 },
];

const DIAMONDS = [
  { x: 160, y: 340, s: 10, delay: 0.3 },
  { x: 420, y: 200, s: 7, delay: 0.9 },
  { x: 60, y: 260, s: 6, delay: 1.4 },
];

/**
 * Ambient jewelry background motif — thin gold circles and small diamond
 * marks on dark, for use inside dark-themed sections. Low-opacity layer,
 * drop inside a `relative` parent with `absolute inset-0`.
 */
export function JewelryMotif({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 560 440"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    >
      <g stroke="var(--gold)" strokeWidth={0.6} fill="none" opacity={0.35}>
        {CIRCLES.map((c, i) =>
          prefersReducedMotion ? (
            <circle key={i} cx={c.cx} cy={c.cy} r={c.r} />
          ) : (
            <motion.circle
              key={i}
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              animate={{ opacity: [0.2, 0.45, 0.2] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
            />
          ),
        )}
      </g>
      <g fill="var(--gold)" opacity={0.5}>
        {DIAMONDS.map((d, i) => (
          <path
            key={i}
            d={`M${d.x} ${d.y - d.s} L${d.x + d.s} ${d.y} L${d.x} ${d.y + d.s} L${d.x - d.s} ${d.y} Z`}
          />
        ))}
      </g>
      <g stroke="var(--gold)" strokeWidth={0.4} opacity={0.2}>
        <line x1="0" y1="220" x2="180" y2="220" />
        <line x1="380" y1="130" x2="560" y2="130" />
      </g>
    </svg>
  );
}
