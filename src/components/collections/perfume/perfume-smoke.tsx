"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const WISPS = [
  { d: "M-40 320 C40 260 20 180 110 170 C200 160 190 80 300 60", delay: 0, duration: 22 },
  { d: "M520 380 C440 320 460 240 380 210 C300 180 320 100 240 70", delay: 3, duration: 26 },
  { d: "M120 420 C180 360 160 280 260 260 C360 240 350 150 460 130", delay: 6, duration: 24 },
];

/**
 * Ambient gold-tinted smoke wisps — ultra-soft, slow-drifting curved paths,
 * meant as a low-opacity background layer (drop inside a `relative` parent
 * with `absolute inset-0`). Static (no drift) when reduced motion is set.
 */
export function PerfumeSmoke({ className }: { className?: string }) {
  const uid = useId().replace(/[:«»]/g, "");
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 560 480"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    >
      <defs>
        <filter id={`smokeBlur-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <linearGradient id={`smokeFade-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--gold)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--gold)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g filter={`url(#smokeBlur-${uid})`} opacity={0.16}>
        {WISPS.map((wisp, i) =>
          prefersReducedMotion ? (
            <path key={i} d={wisp.d} stroke={`url(#smokeFade-${uid})`} strokeWidth={18} fill="none" strokeLinecap="round" />
          ) : (
            <motion.path
              key={i}
              d={wisp.d}
              stroke={`url(#smokeFade-${uid})`}
              strokeWidth={18}
              fill="none"
              strokeLinecap="round"
              initial={{ opacity: 0.4, x: 0 }}
              animate={{ opacity: [0.3, 0.6, 0.3], x: [0, 16, 0], y: [0, -10, 0] }}
              transition={{ duration: wisp.duration, delay: wisp.delay, repeat: Infinity, ease: "easeInOut" }}
            />
          ),
        )}
      </g>
    </svg>
  );
}
