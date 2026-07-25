"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Decorative perfume-bottle line art with gentle cursor parallax. Used by the
 * perfume collection hero. Respects reduced motion.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 100, damping: 20 });
  const sy = useSpring(my, { stiffness: 100, damping: 20 });
  const rotateX = useTransform(sy, [-40, 40], [6, -6]);
  const rotateY = useTransform(sx, [-40, 40], [-6, 6]);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width) * 80 - 40);
    my.set(((e.clientY - rect.top) / rect.height) * 80 - 40);
  }

  function onMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center [perspective:1200px]"
    >
      <motion.div
        aria-hidden
        initial={{ opacity: 0, y: 16 }}
        animate={{
          opacity: 1,
          y: reduceMotion ? 0 : [0, -10, 0],
        }}
        transition={{
          opacity: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
          y: { duration: 6, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" },
        }}
        style={{ rotateX: reduceMotion ? 0 : rotateX, rotateY: reduceMotion ? 0 : rotateY }}
        className="relative h-full w-full"
      >
        <svg viewBox="0 0 400 460" fill="none" className="h-full w-full drop-shadow-[0_35px_60px_rgba(28,25,23,0.18)]">
          {/* botanical sprig */}
          <g stroke="var(--gold)" strokeWidth="1.2" opacity="0.55">
            <path d="M120 120 C 90 90, 70 60, 60 20" />
            <path d="M92 96 C 78 92, 64 96, 54 108" />
            <path d="M104 76 C 96 62, 100 46, 114 34" />
          </g>

          {/* bottle body */}
          <rect x="130" y="150" width="140" height="220" rx="18" stroke="var(--ink)" strokeWidth="2" fill="var(--ivory)" />
          <rect x="146" y="170" width="108" height="180" rx="10" stroke="var(--gold)" strokeWidth="1" fill="none" opacity="0.5" />

          {/* liquid fill */}
          <path d="M136 260 L264 260 L264 364 Q264 364 258 364 L142 364 Q136 364 136 358 Z" fill="var(--gold-light)" opacity="0.35" />

          {/* neck + cap */}
          <rect x="176" y="108" width="48" height="48" fill="var(--ivory)" stroke="var(--ink)" strokeWidth="2" />
          <rect x="164" y="72" width="72" height="42" rx="6" fill="var(--ink)" />
          <rect x="180" y="56" width="40" height="20" rx="4" fill="var(--gold-dark)" />

          {/* label */}
          <rect x="152" y="222" width="96" height="56" rx="4" stroke="var(--gold-dark)" strokeWidth="1" fill="var(--ivory)" />
          <line x1="166" y1="240" x2="234" y2="240" stroke="var(--gold-dark)" strokeWidth="1" />
          <line x1="166" y1="254" x2="216" y2="254" stroke="var(--gold-dark)" strokeWidth="1" />

          {/* lipstick accent */}
          <g transform="translate(272 220) rotate(18)">
            <rect x="0" y="0" width="26" height="90" rx="8" fill="var(--ink)" />
            <path d="M0 0 L26 0 L18 -34 Q13 -46 8 -34 Z" fill="var(--gold)" />
          </g>

          {/* sparkle accents */}
          <path d="M330 100 L334 112 L346 116 L334 120 L330 132 L326 120 L314 116 L326 112 Z" fill="var(--gold)" opacity="0.8" />
          <circle cx="96" cy="180" r="2.5" fill="var(--gold)" opacity="0.6" />
          <circle cx="112" cy="200" r="1.6" fill="var(--gold)" opacity="0.5" />
        </svg>
      </motion.div>
    </div>
  );
}
