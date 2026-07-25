"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { generalInquiryLink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/lib/site-settings-context";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { InstagramIcon } from "@/components/ui/social-icons";

/**
 * Closing WhatsApp/Instagram CTA band, shared across bespoke collection
 * pages. Stands in for a "Newsletter" section — there is no email/newsletter
 * backend anywhere in this app, the whole site is WhatsApp-inquiry only.
 */
export function CollectionConnect({
  eyebrow,
  title,
  description,
  whatsappLabel = "Message Us on WhatsApp",
  instagramLabel = "Follow the Edit",
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  whatsappLabel?: string;
  instagramLabel?: string;
  children?: ReactNode;
}) {
  const { whatsappNumber } = useSiteSettings();

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-3xl border border-gold/25 bg-ink px-8 py-14 text-center sm:px-16"
      >
        <div className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-gold/20 blur-[100px]" />

        <span className="text-[11px] uppercase tracking-[0.35em] text-gold-light">{eyebrow}</span>
        <h2 className="heading-luxe mt-4 font-display text-3xl leading-tight text-ivory sm:text-4xl">{title}</h2>
        <SparkleDivider className="mt-6" tone="ivory" />
        <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-ivory/70">{description}</p>

        {children}

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={generalInquiryLink(whatsappNumber, siteConfig.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-elevate inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-[12px] uppercase tracking-[0.16em] text-ink hover:bg-gold-light"
          >
            <MessageCircle className="h-4 w-4" />
            {whatsappLabel}
          </a>
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-elevate inline-flex items-center gap-2 rounded-full border border-ivory/20 px-8 py-4 text-[12px] uppercase tracking-[0.16em] text-ivory hover:border-gold hover:text-gold-light"
          >
            <InstagramIcon className="h-4 w-4" />
            {instagramLabel}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
