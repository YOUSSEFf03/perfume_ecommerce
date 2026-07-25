"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const BLOBS = [
  { cx: 80, cy: 90, rx: 120, ry: 90, color: "var(--gold-light)", delay: 0 },
  { cx: 480, cy: 340, rx: 150, ry: 110, color: "oklch(0.88 0.05 45)", delay: 2 },
];

const STROKES = [
  "M40 260 C120 230 160 280 260 250 C340 226 360 180 440 190",
  "M60 400 C140 380 180 420 280 400",
];

/**
 * Ambient makeup background motif — soft warm cream-splash blobs and a couple
 * of loose brush-stroke swooshes. Low-opacity layer, drop inside a `relative`
 * parent with `absolute inset-0`.
 */
export function MakeupMotif({ className }: { className?: string }) {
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
        <filter id={`blur-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>

      <g filter={`url(#blur-${uid})`} opacity={0.4}>
        {BLOBS.map((blob, i) =>
          prefersReducedMotion ? (
            <ellipse key={i} cx={blob.cx} cy={blob.cy} rx={blob.rx} ry={blob.ry} fill={blob.color} />
          ) : (
            <motion.ellipse
              key={i}
              cx={blob.cx}
              cy={blob.cy}
              rx={blob.rx}
              ry={blob.ry}
              fill={blob.color}
              animate={{ opacity: [0.6, 0.9, 0.6], scale: [1, 1.06, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: blob.delay }}
              style={{ transformOrigin: `${blob.cx}px ${blob.cy}px` }}
            />
          ),
        )}
      </g>

      <g stroke="var(--gold-dark)" strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.1}>
        {STROKES.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
