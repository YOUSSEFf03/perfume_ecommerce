import Link from "next/link";
import { SparkleDivider } from "@/components/ui/sparkle-divider";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-28 text-center">
      <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
        Quick Chic
      </span>
      <h1 className="mt-4 font-display text-4xl text-ink">Page Not Found</h1>
      <SparkleDivider className="mt-6" />
      <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist, or may have moved.
      </p>
      <Link
        href="/collections"
        className="btn-elevate mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[12px] uppercase tracking-[0.16em] text-ivory hover:bg-gold-dark"
      >
        Browse the Collection
      </Link>
    </div>
  );
}
