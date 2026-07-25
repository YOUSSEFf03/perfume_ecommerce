"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { generalInquiryLink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/lib/site-settings-context";
import { siteConfig } from "@/lib/site-config";

export function WhatsAppFloatButton() {
  const { whatsappNumber } = useSiteSettings();
  return (
    <motion.a
      href={generalInquiryLink(whatsappNumber, siteConfig.name)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.1, duration: 0.5, ease: "backOut" }}
      whileHover={{ scale: 1.06, y: -3 }}
      whileTap={{ scale: 0.96, y: 0 }}
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-ink px-4 py-4 text-ivory shadow-[0_8px_30px_-6px_rgba(0,0,0,0.4)] transition-colors duration-300 hover:bg-gold-dark sm:px-5"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/40 [animation-duration:2.4s]" />
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[12px] uppercase tracking-[0.14em] transition-all duration-300 group-hover:max-w-[9rem]">
        Order on WhatsApp
      </span>
    </motion.a>
  );
}
