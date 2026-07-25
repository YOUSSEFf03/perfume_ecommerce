"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, MessageCircle } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { navLinks, siteConfig } from "@/lib/site-config";
import { generalInquiryLink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/lib/site-settings-context";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { whatsappNumber } = useSiteSettings();
  const whatsappHref = generalInquiryLink(whatsappNumber, siteConfig.name);
  // The homepage opens on a dark showroom hero — keep the nav readable over it until scrolled.
  const overDark = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500",
        scrolled
          ? "bg-ivory/90 backdrop-blur-md border-b border-border shadow-[0_1px_0_0_var(--gold-light)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-3.5">
          <span className="relative block h-16 w-16 shrink-0">
            <Image
              src="/brand/logo-mark.png"
              alt="Quick Chic"
              fill
              sizes="64px"
              className="object-contain"
              priority
            />
          </span>
          <span className="hidden flex-col justify-center leading-tight sm:flex">
            <span className={cn("font-display text-xl tracking-luxe transition-colors duration-500", overDark ? "text-ivory" : "text-ink")}>
              QUICK CHIC
            </span>
            <span className={cn("mt-1 text-[10px] uppercase tracking-[0.22em] transition-colors duration-500", overDark ? "text-ivory/60" : "text-muted-foreground")}>
              {siteConfig.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative py-1.5 text-[12.5px] uppercase tracking-[0.1em] transition-colors duration-300",
                  overDark ? "text-ivory/75 hover:text-gold-light" : "text-ink/75 hover:text-gold-dark",
                  active && (overDark ? "text-gold-light" : "text-gold-dark")
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100",
                    active && "scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-elevate hidden items-center gap-2 rounded-full border border-ink/15 bg-ink px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] text-ivory hover:border-gold-dark hover:bg-gold-dark sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                "btn-elevate inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500 lg:hidden",
                overDark ? "border-ivory/25 text-ivory hover:border-gold-light hover:text-gold-light" : "border-ink/15 text-ink hover:border-gold hover:text-gold-dark"
              )}
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-ivory border-l border-border w-[80vw] sm:w-80">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="mt-14 flex flex-col gap-1 px-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 font-display text-xl text-ink"
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-elevate mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-ivory hover:bg-gold-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
