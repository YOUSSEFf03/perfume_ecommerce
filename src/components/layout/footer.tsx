import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { Category } from "@/lib/api/types";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/ui/social-icons";

export function Footer({ categories }: { categories: Category[] }) {
  return (
    <footer className="border-t border-border bg-beige/60">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-3">
              <span className="relative block h-12 w-12 shrink-0">
                <Image src="/brand/logo-mark.png" alt="Quick Chic" fill sizes="48px" className="object-contain" />
              </span>
              <span className="font-display text-lg tracking-luxe text-ink">QUICK CHIC</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm uppercase tracking-[0.2em] text-ink">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-gold-dark">Home</Link></li>
              <li><Link href="/collections" className="hover:text-gold-dark">Collection</Link></li>
              <li><Link href="/#about" className="hover:text-gold-dark">About</Link></li>
              <li><Link href="/#contact" className="hover:text-gold-dark">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm uppercase tracking-[0.2em] text-ink">
              Categories
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/collections/${category.slug}`} className="hover:text-gold-dark">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm uppercase tracking-[0.2em] text-ink">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-dark" /> {siteConfig.email}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-dark" /> {siteConfig.address}
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-gold hover:text-gold-dark"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-gold hover:text-gold-dark"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-gold hover:text-gold-dark"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <SparkleDivider className="my-10" />

        <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
