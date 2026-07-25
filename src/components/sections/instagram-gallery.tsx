"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { InstagramIcon } from "@/components/ui/social-icons";

const GALLERY_IMAGES = [
  { src: "/images/Follow_Along/follow-1.jpeg", tall: true },
  { src: "/images/Follow_Along/follow-2.jpeg", tall: false },
  { src: "/images/Follow_Along/follow-3.jpeg", tall: false },
  { src: "/images/Follow_Along/follow-4.png", tall: true },
];

export function InstagramGallery() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-xl text-center"
      >
        <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
          Inside the Showroom
        </span>
        <h2 className="heading-luxe mt-4 font-display text-4xl leading-tight text-ink">@quickchic</h2>
        <SparkleDivider className="mt-6" />
      </motion.div>

      <div className="mt-14 columns-2 gap-4 sm:columns-3 lg:columns-4">
        {GALLERY_IMAGES.map((tile, i) => (
          <motion.a
            key={tile.src}
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
            className={`group relative mb-4 block overflow-hidden rounded-xl border border-border ${
              tile.tall ? "aspect-[3/4]" : "aspect-square"
            }`}
          >
            <Image
              src={tile.src}
              alt="Quick Chic on Instagram"
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/50 group-hover:opacity-100">
              <InstagramIcon className="h-6 w-6 text-ivory" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
