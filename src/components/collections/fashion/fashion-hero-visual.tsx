"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Bespoke fashion hero centerpiece — a draped fabric silhouette built from
 * layered translucent folds, standing in for editorial photography (none
 * exists in this project). Same gradient/filter technique as the other
 * category heroes.
 */
export function FashionHeroVisual() {
  const uid = useId().replace(/[:«»]/g, "");
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-lg">
      <svg viewBox="0 0 380 480" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`fold1-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--beige)" />
            <stop offset="100%" stopColor="var(--gold-light)" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id={`fold2-${uid}`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--ivory)" />
            <stop offset="100%" stopColor="var(--beige)" />
          </linearGradient>
          <filter id={`soft-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <rect x="0" y="0" width="380" height="480" fill="var(--beige)" opacity={0.25} rx="4" />

        <motion.g
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* draped fabric folds, back to front */}
          <path d="M60 40 C40 160 30 320 70 460 L150 460 C120 320 130 160 150 40 Z" fill={`url(#fold2-${uid})`} opacity={0.7} />
          <path d="M170 20 C150 160 145 320 180 470 L260 470 C240 320 250 160 260 20 Z" fill={`url(#fold1-${uid})`} />
          <path d="M240 60 C230 180 235 320 270 450 L330 450 C310 320 305 180 300 60 Z" fill={`url(#fold2-${uid})`} opacity={0.55} />

          {/* fold-line detailing */}
          <g stroke="var(--gold-dark)" strokeWidth={0.6} fill="none" opacity={0.3}>
            <path d="M185 40 C168 160 165 300 195 460" />
            <path d="M235 40 C222 160 220 300 245 460" />
          </g>

          {/* hem shadow */}
          <ellipse cx="215" cy="466" rx="120" ry="10" fill="var(--ink)" opacity={0.12} filter={`url(#soft-${uid})`} />
        </motion.g>

        {/* thin gold seam line, drifting subtly */}
        <motion.path
          d="M40 100 h300"
          stroke="var(--gold)"
          strokeWidth={0.6}
          opacity={0.4}
          animate={prefersReducedMotion ? {} : { x: [-4, 4, -4] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
