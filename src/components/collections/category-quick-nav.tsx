import Link from "next/link";
import type { Category } from "@/lib/api/types";
import { cn } from "@/lib/utils";

/** Slim category-switcher pill row used at the top of each bespoke collection page. */
export function CategoryQuickNav({
  categories,
  activeSlug,
  dark = false,
}: {
  categories: Category[];
  activeSlug: string;
  dark?: boolean;
}) {
  return (
    <nav className={cn("mx-auto flex max-w-7xl flex-wrap justify-center gap-2 px-6 pt-14 lg:px-10", dark && "bg-ink")}>
      {categories.map((category) => {
        const active = category.slug === activeSlug;
        return (
          <Link
            key={category.id}
            href={`/collections/${category.slug}`}
            className={cn(
              "rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] transition-colors",
              active
                ? dark
                  ? "bg-gold text-ink"
                  : "bg-ink text-ivory"
                : dark
                  ? "border border-ivory/15 text-ivory/60 hover:border-gold hover:text-gold-light"
                  : "border border-ink/15 text-ink/70 hover:border-gold hover:text-gold-dark",
            )}
          >
            {category.name}
          </Link>
        );
      })}
    </nav>
  );
}
