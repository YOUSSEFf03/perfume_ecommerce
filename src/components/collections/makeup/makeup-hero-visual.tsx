"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Soft floating powder dust — warm-toned, gentler and slower than the perfume gold dust. */
function Dust({ x, y, r = 1.4, duration = 5, delay = 0 }: { x: number; y: number; r?: number; duration?: number; delay?: number }) {
  return (
    <motion.circle
      cx={x}
      cy={y}
      r={r}
      fill="var(--gold-light)"
      initial={{ opacity: 0.1 }}
      animate={{ opacity: [0.1, 0.4, 0.1], y: [y, y - 8, y] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

/**
 * Bespoke makeup hero centerpiece — powder compact, lipstick and brush,
 * warm-gradient composition. Same SVG-gradient/filter technique as the
 * perfume hero's bottle (see hero-visual.tsx), scoped to a lighter build.
 */
export function MakeupHeroVisual() {
  const uid = useId().replace(/[:«»]/g, "");
  const prefersReducedMotion = useReducedMotion();
  const float = prefersReducedMotion
    ? {}
    : { animate: { y: [0, -5, 0] }, transition: { duration: 7, repeat: Infinity, ease: "easeInOut" as const } };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-xl">
      <svg viewBox="0 0 430 430" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`warmGlow-${uid}`} cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="var(--gold-light)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--gold-light)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`compactMetal-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--gold-light)" />
            <stop offset="100%" stopColor="var(--gold-dark)" />
          </linearGradient>
          <radialGradient id={`powder-${uid}`} cx="42%" cy="38%" r="70%">
            <stop offset="0%" stopColor="oklch(0.88 0.05 45)" />
            <stop offset="100%" stopColor="oklch(0.74 0.07 40)" />
          </radialGradient>
          <linearGradient id={`mirror-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--ivory)" stopOpacity="0.9" />
            <stop offset="55%" stopColor="var(--beige)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--gold-light)" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id={`lipstick-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.55 0.16 20)" />
            <stop offset="100%" stopColor="oklch(0.4 0.14 18)" />
          </linearGradient>
          <filter id={`soft-${uid}`} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id={`sheen-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
            <feSpecularLighting in="blur" surfaceScale="4" specularConstant="0.85" specularExponent="14" lightingColor="var(--ivory)" result="spec">
              <feDistantLight azimuth="230" elevation="50" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" />
          </filter>
        </defs>

        <ellipse cx="215" cy="200" rx="220" ry="200" fill={`url(#warmGlow-${uid})`} />

        {/* grounding shadow */}
        <ellipse cx="215" cy="360" rx="130" ry="14" fill="var(--ink)" opacity={0.12} filter={`url(#soft-${uid})`} />

        {/* ---- powder compact, open ---- */}
        <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <motion.g {...float}>
            {/* mirror lid, tilted back */}
            <g transform="translate(215,230) rotate(-8)">
              <rect x="-95" y="-190" width="190" height="140" rx="14" fill={`url(#mirror-${uid})`} stroke="var(--gold-dark)" strokeWidth={2.4} />
              <rect x="-95" y="-190" width="190" height="140" rx="14" fill="white" filter={`url(#sheen-${uid})`} style={{ mixBlendMode: "screen" }} opacity={0.5} />
              <rect x="-80" y="-176" width="160" height="112" rx="8" fill="none" stroke="var(--gold)" strokeWidth={0.8} opacity={0.5} />
            </g>

            {/* base with pressed powder */}
            <g transform="translate(215,230)">
              <rect x="-100" y="-6" width="200" height="46" rx="16" fill={`url(#compactMetal-${uid})`} stroke="var(--gold-dark)" strokeWidth={2} />
              <ellipse cx="0" cy="-6" rx="98" ry="30" fill={`url(#compactMetal-${uid})`} stroke="var(--gold-dark)" strokeWidth={2} />
              <ellipse cx="0" cy="-8" rx="78" ry="22" fill={`url(#powder-${uid})`} />
              <ellipse cx="0" cy="-8" rx="78" ry="22" fill="none" stroke="var(--gold-dark)" strokeWidth={0.6} opacity={0.4} />
              {/* pressed-powder cross-hatch */}
              <g stroke="oklch(0.6 0.06 40)" strokeWidth={0.4} opacity={0.35}>
                <path d="M-60 -8 h120 M-50 -14 h100 M-50 -2 h100" />
              </g>
              <circle cx="-30" cy="-13" r="4" fill="var(--ivory)" opacity={0.5} filter={`url(#soft-${uid})`} />
            </g>
          </motion.g>
        </motion.g>

        {/* ---- lipstick, leaning right ---- */}
        <motion.g
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, rotate: prefersReducedMotion ? 0 : [0, 2, 0] }}
          transition={{ opacity: { duration: 0.9, delay: 0.35 }, y: { duration: 0.9, delay: 0.35 }, rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.35 } }}
          style={{ transformOrigin: "320px 330px" }}
        >
          <g transform="translate(320,330) rotate(18)" strokeLinecap="round" strokeLinejoin="round">
            <rect x="-14" y="-10" width="28" height="60" rx="7" fill={`url(#compactMetal-${uid})`} stroke="var(--gold-dark)" strokeWidth={1.4} />
            <path d="M-12 -10 C-12 -30 -6 -46 4 -52 C11 -42 10 -24 10 -10 Z" fill={`url(#lipstick-${uid})`} stroke="var(--gold-dark)" strokeWidth={1.1} />
            <path d="M-9 -14 C-9 -28 -4 -40 4 -46" stroke="var(--ivory)" strokeWidth={1.6} opacity={0.28} fill="none" />
          </g>
        </motion.g>

        {/* ---- brush, back left ---- */}
        <motion.g
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, rotate: prefersReducedMotion ? 0 : [-1, 1, -1] }}
          transition={{ opacity: { duration: 0.9, delay: 0.5 }, y: { duration: 0.9, delay: 0.5 }, rotate: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.5 } }}
          style={{ transformOrigin: "118px 300px" }}
        >
          <g transform="translate(118,300) rotate(-24)" strokeLinecap="round">
            <path d="M0 0 v70" stroke="var(--gold-dark)" strokeWidth={5} />
            <path d="M0 0 v70" stroke={`url(#compactMetal-${uid})`} strokeWidth={3.4} />
            <ellipse cx="0" cy="-22" rx="17" ry="26" fill="oklch(0.58 0.05 40)" opacity={0.9} />
            <ellipse cx="0" cy="-22" rx="17" ry="26" fill="none" stroke="oklch(0.4 0.04 40)" strokeWidth={0.6} opacity={0.5} />
            <g stroke="oklch(0.68 0.05 42)" strokeWidth={0.5} opacity={0.6}>
              <path d="M-10 -40 q10 18 0 36" />
              <path d="M0 -44 q6 20 0 40" />
              <path d="M10 -40 q-10 18 0 36" />
            </g>
          </g>
        </motion.g>

        {/* powder dust */}
        <Dust x={130} y={120} r={1.6} duration={4.4} delay={0.2} />
        <Dust x={320} y={150} r={1.2} duration={5.2} delay={1} />
        <Dust x={260} y={90} r={1} duration={4.8} delay={1.6} />
        <Dust x={90} y={220} r={1.3} duration={5} delay={0.8} />
      </svg>
    </div>
  );
}
