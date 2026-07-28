"use client";

import { MessageCircle } from "lucide-react";
import { SectionShell } from "@/components/collections/section-shell";
import { InstagramIcon } from "@/components/ui/social-icons";
import { siteConfig } from "@/lib/site-config";
import { generalInquiryLink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/lib/site-settings-context";

/** Replaces a typical "newsletter" section — there's no backend to submit a signup to, so this points to the two channels that actually work: WhatsApp and Instagram. */
export function StayInTouch() {
  const { whatsappNumber } = useSiteSettings();

  return (
    <SectionShell
      eyebrow="Stay in the Loop"
      title="New Scents, First Look"
      description="No inbox clutter — follow the showroom on Instagram or message us on WhatsApp, and you'll be the first to know when something new arrives."
      glow={false}
    >
      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href={siteConfig.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-elevate inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.16em] text-ivory hover:bg-gold-dark"
        >
          <InstagramIcon className="h-4 w-4" />
          Follow on Instagram
        </a>
        <a
          href={generalInquiryLink(whatsappNumber, siteConfig.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-elevate inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-8 py-4 text-[12px] uppercase tracking-[0.16em] text-ink hover:border-gold hover:bg-gold/5 hover:text-gold-dark"
        >
          <MessageCircle className="h-4 w-4" />
          Message on WhatsApp
        </a>
      </div>
    </SectionShell>
  );
}
