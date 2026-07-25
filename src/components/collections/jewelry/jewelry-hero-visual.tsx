"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Bespoke jewelry hero centerpiece — a faceted gem on a fine chain, lit by a
 * soft spotlight against dark. Same gradient/filter technique as the other
 * category heroes, tuned for a dark ground.
 */
export function JewelryHeroVisual() {
  const uid = useId().replace(/[:«»]/g, "");
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-xl">
      <svg viewBox="0 0 430 430" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`spotlight-${uid}`} cx="50%" cy="30%" r="55%">
            <stop offset="0%" stopColor="var(--gold-light)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--gold-light)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`gemFacet1-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--gold-light)" />
            <stop offset="100%" stopColor="var(--gold)" />
          </linearGradient>
          <linearGradient id={`gemFacet2-${uid}`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--gold)" />
            <stop offset="100%" stopColor="var(--gold-dark)" />
          </linearGradient>
          <linearGradient id={`chain-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--gold-light)" />
            <stop offset="100%" stopColor="var(--gold-dark)" />
          </linearGradient>
          <filter id={`glow-${uid}`} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id={`sheen-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="blur" />
            <feSpecularLighting in="blur" surfaceScale="5" specularConstant="1" specularExponent="20" lightingColor="var(--ivory)" result="spec">
              <feDistantLight azimuth="235" elevation="55" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" />
          </filter>
        </defs>

        <ellipse cx="215" cy="150" rx="220" ry="200" fill={`url(#spotlight-${uid})`} />

        {/* fine chain, draping from top corners down to the gem */}
        <motion.path
          d="M40 0 C60 70 120 120 180 150 M390 0 C370 70 310 120 250 150"
          stroke={`url(#chain-${uid})`}
          strokeWidth={1.4}
          fill="none"
          opacity={0.7}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* ambient contact shadow */}
        <ellipse cx="215" cy="330" rx="90" ry="10" fill="black" opacity={0.35} filter={`url(#glow-${uid})`} />

        {/* the gem — faceted, suspended, gently swaying */}
        <motion.g
          initial={{ opacity: 0, y: -20 }}
          animate={{
            opacity: 1,
            y: 0,
            rotate: prefersReducedMotion ? 0 : [-2, 2, -2],
          }}
          transition={{
            opacity: { duration: 1, delay: 0.3 },
            y: { duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
            rotate: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 },
          }}
          style={{ transformOrigin: "215px 150px" }}
        >
          <g transform="translate(215,230)">
            {/* crown facets */}
            <path d="M-70 -80 L0 -110 L70 -80 L0 -55 Z" fill={`url(#gemFacet1-${uid})`} stroke="var(--gold-dark)" strokeWidth={1} />
            <path d="M-70 -80 L-35 -20 L0 -55 Z" fill={`url(#gemFacet2-${uid})`} stroke="var(--gold-dark)" strokeWidth={0.8} />
            <path d="M70 -80 L35 -20 L0 -55 Z" fill={`url(#gemFacet1-${uid})`} stroke="var(--gold-dark)" strokeWidth={0.8} opacity={0.9} />
            {/* pavilion facets, tapering to a point */}
            <path d="M-35 -20 L0 60 L0 -55 Z" fill={`url(#gemFacet2-${uid})`} stroke="var(--gold-dark)" strokeWidth={0.7} opacity={0.85} />
            <path d="M35 -20 L0 60 L0 -55 Z" fill={`url(#gemFacet1-${uid})`} stroke="var(--gold-dark)" strokeWidth={0.7} opacity={0.95} />
            <path d="M-70 -80 L-35 -20 L0 -55 Z M70 -80 L35 -20 L0 -55 Z" fill="white" filter={`url(#sheen-${uid})`} style={{ mixBlendMode: "screen" }} opacity={0.6} />
            {/* catch-light glint */}
            <motion.circle
              cx="-18"
              cy="-70"
              r="2.4"
              fill="var(--ivory)"
              animate={{ opacity: [0.3, 0.9, 0.3] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
