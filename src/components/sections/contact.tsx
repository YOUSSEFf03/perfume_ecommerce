"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { generalInquiryLink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/lib/site-settings-context";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { InstagramIcon, FacebookIcon } from "@/components/ui/social-icons";

export function Contact() {
  const { whatsappNumber } = useSiteSettings();
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-3xl border border-gold/25 bg-ink px-8 py-16 text-center sm:px-16"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/20 blur-[100px]" />
        <span className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l border-t border-gold/40 sm:left-8 sm:top-8" />
        <span className="pointer-events-none absolute right-5 top-5 h-5 w-5 border-r border-t border-gold/40 sm:right-8 sm:top-8" />
        <span className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b border-l border-gold/40 sm:bottom-8 sm:left-8" />
        <span className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b border-r border-gold/40 sm:bottom-8 sm:right-8" />

        <span className="text-[11px] uppercase tracking-[0.35em] text-gold-light">
          Reserve a Viewing
        </span>
        <h2 className="heading-luxe mt-4 font-display text-4xl leading-tight text-ivory sm:text-5xl">
          Have a Question or Ready to Order?
        </h2>
        <SparkleDivider className="mt-6" tone="ivory" />
        <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-ivory/70">
          Message us any time — every conversation is answered personally, by
          someone who knows the cabinet.
        </p>

        <a
          href={generalInquiryLink(whatsappNumber, siteConfig.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-elevate mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-[12px] uppercase tracking-[0.16em] text-ink hover:bg-gold-light"
        >
          <MessageCircle className="h-4 w-4" />
          Message Us on WhatsApp
        </a>

        <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-6 border-t border-ivory/10 pt-10 text-left sm:grid-cols-3">
          <div className="flex items-center gap-3 text-ivory/80">
            <Mail className="h-4 w-4 shrink-0 text-gold-light" />
            <span className="text-sm">{siteConfig.email}</span>
          </div>
          <div className="flex items-center gap-3 text-ivory/80">
            <MapPin className="h-4 w-4 shrink-0 text-gold-light" />
            <span className="text-sm">{siteConfig.address}</span>
          </div>
          <div className="flex items-center gap-3">
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-ivory/80 hover:text-gold-light">
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-ivory/80 hover:text-gold-light">
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
