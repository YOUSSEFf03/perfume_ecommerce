import type { Metadata } from "next";
import { CategoryGrid } from "@/components/collections/category-grid";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { getCategories } from "@/lib/api/categories";

export const metadata: Metadata = {
  title: "The Collection",
  description: "Browse the full Quick Chic collection of perfumes, makeup, fashion accessories and jewelry.",
};

export default async function CollectionsPage() {
  const categories = await getCategories().catch(() => []);

  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-10 lg:pt-24">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
            Quick Chic
          </span>
          <h1 className="mt-4 font-display text-4xl text-ink sm:text-5xl">
            The Full Collection
          </h1>
          <SparkleDivider className="mt-6" />
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            Four edits, each with its own home. Choose where to begin.
          </p>
        </div>

        <div className="mt-14">
          <CategoryGrid categories={categories} />
        </div>
      </div>
    </div>
  );
}
