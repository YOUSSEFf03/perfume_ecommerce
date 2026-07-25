"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import type { Product } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/api/images";
import { ProductArt } from "@/components/product/product-art";
import { productInquiryLink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/lib/site-settings-context";
import { truncate, idToArtVariant, cn } from "@/lib/utils";

const CARD_VARIANTS = {
  default: {
    card: "rounded-2xl border border-border bg-card hover:shadow-[0_20px_45px_-20px_rgba(28,25,23,0.25)]",
    aspect: "aspect-square",
    minimal: false,
    dark: false,
  },
  apothecary: {
    card: "rounded-[1.75rem] border border-gold/25 bg-gradient-to-b from-card to-beige/40 backdrop-blur-[1px] hover:border-gold/60 hover:shadow-[0_24px_50px_-22px_rgba(198,161,91,0.45)]",
    aspect: "aspect-square",
    minimal: false,
    dark: false,
  },
  beauty: {
    card: "rounded-[2rem] border border-border bg-gradient-to-b from-card via-card to-gold-light/15 hover:shadow-[0_22px_46px_-20px_rgba(198,161,91,0.35)]",
    aspect: "aspect-square",
    minimal: false,
    dark: false,
  },
  magazine: {
    card: "rounded-sm border-0 bg-transparent hover:shadow-none",
    aspect: "aspect-[4/5]",
    minimal: true,
    dark: false,
  },
  jewel: {
    card: "rounded-2xl border border-gold/30 bg-ink hover:border-gold hover:shadow-[0_24px_55px_-20px_rgba(198,161,91,0.5)]",
    aspect: "aspect-square",
    minimal: false,
    dark: true,
  },
} as const;

export type ProductCardVariant = keyof typeof CARD_VARIANTS;

export function ProductCard({
  product,
  index = 0,
  variant = "default",
}: {
  product: Product;
  index?: number;
  variant?: ProductCardVariant;
}) {
  const { whatsappNumber } = useSiteSettings();
  const [cover] = product.images;
  const { card, aspect, minimal, dark } = CARD_VARIANTS[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.07 }}
      className={cn("group flex flex-col overflow-hidden transition-shadow duration-300", card)}
    >
      <Link href={`/products/${product.id}`} className="block">
        <div className={cn("relative overflow-hidden", aspect)}>
          {cover ? (
            <Image
              src={resolveImageUrl(cover.path)}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <ProductArt
              category={product.category.slug}
              variant={idToArtVariant(product.id)}
              className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-110"
            />
          )}
          {dark && (
            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold-light/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
          )}
        </div>
        <div className={minimal ? "pt-4" : "px-5 pt-4"}>
          {!minimal && (
            <span className={cn("text-[10px] uppercase tracking-[0.22em]", dark ? "text-gold-light" : "text-gold-dark")}>
              {product.category.name}
            </span>
          )}
          <h3
            className={cn(
              "font-display leading-snug",
              dark ? "text-ivory" : "text-ink",
              minimal ? "text-base" : "mt-1.5 text-lg",
            )}
          >
            {product.name}
          </h3>
          {!minimal && (
            <p className={cn("mt-1.5 line-clamp-2 text-[13px] leading-relaxed", dark ? "text-ivory/60" : "text-muted-foreground")}>
              {truncate(product.description, 110)}
            </p>
          )}
          <p
            className={cn(
              "font-medium",
              dark ? "text-gold-light" : "text-ink",
              minimal ? "mt-1 text-xs text-muted-foreground" : "mt-2 text-sm",
            )}
          >
            ${product.price.toFixed(2)}
          </p>
        </div>
      </Link>

      <div className={cn("mt-4 flex items-center gap-3 pb-2", minimal ? "justify-start" : "justify-end px-5 pb-5")}>
        <a
          href={productInquiryLink(whatsappNumber, product.name)}
          target="_blank"
          rel="noopener noreferrer"
          className={
            minimal
              ? "inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-ink/70 transition-colors hover:text-gold-dark"
              : dark
                ? "btn-elevate inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-ink hover:bg-gold-light"
                : "btn-elevate inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-ivory hover:bg-gold-dark"
          }
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {minimal ? "Inquire" : "Order on WhatsApp"}
        </a>
      </div>
    </motion.div>
  );
}
