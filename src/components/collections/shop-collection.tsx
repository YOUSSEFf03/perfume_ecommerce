"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { Product } from "@/lib/api/types";
import type { ProductCardVariant } from "@/components/product/product-card";
import { ProductGrid } from "@/components/product/product-grid";
import { SectionShell } from "@/components/collections/section-shell";
import { VitrineFrame } from "@/components/ui/vitrine-frame";
import { cn } from "@/lib/utils";

/** A thematic filter chip. `bucket` is an index into the deterministic id-hash buckets — see bucketOf(). */
export type ShopFilter = {
  label: string;
  bucket: number;
};

/** Deterministic string hash used to bucket products into editorial groups (no real taxonomy field exists). */
function bucketOf(id: string, buckets: number): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(hash) % buckets;
}

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A–Z" },
] as const;

type SortKey = (typeof SORT_OPTIONS)[number]["value"];

function sortProducts(products: Product[], sort: SortKey): Product[] {
  const list = [...products];
  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "name-asc":
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
    default:
      return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}

/**
 * The single product showcase for a category page — replaces what used to be
 * several overlapping sections (Featured, shop-by-* shelves, New Arrivals).
 * Search, sort and the optional thematic filter chips all operate on the one
 * already-loaded product list; "Load More" reveals more of the same list
 * rather than a further section.
 */
export function ShopCollection({
  products,
  variant,
  dark = false,
  eyebrow = "The Full Edit",
  title = "Shop the Collection",
  description,
  filters,
  pageSize = 8,
}: {
  products: Product[];
  variant: ProductCardVariant;
  dark?: boolean;
  eyebrow?: string;
  title?: string;
  description?: string;
  filters?: ShopFilter[];
  pageSize?: number;
}) {
  const totalBuckets = filters?.length ?? 0;
  const filterOptions = useMemo(
    () => [{ label: "All", bucket: -1 }, ...(filters ?? [])],
    [filters]
  );
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");
  const [visibleCount, setVisibleCount] = useState(pageSize);

  function selectFilter(label: string) {
    setActiveFilter(label);
    setVisibleCount(pageSize);
  }

  const filtered = useMemo(() => {
    const activeBucket = filterOptions.find((f) => f.label === activeFilter)?.bucket ?? -1;
    const q = query.trim().toLowerCase();
    const list = products
      .filter((p) => activeBucket === -1 || bucketOf(p.id, totalBuckets) === activeBucket)
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    return sortProducts(list, sort);
  }, [products, filterOptions, activeFilter, query, sort, totalBuckets]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  if (products.length === 0) {
    return (
      <SectionShell
        id="shop"
        eyebrow={eyebrow}
        title={title}
        description="This edit is being restocked — check back soon."
        dark={dark}
        glow={false}
      >
        <VitrineFrame numeral="—" label="Coming Soon" className="mx-auto max-w-md py-16 text-center">
          <div className="px-8">
            <p className="font-display text-2xl text-ivory">New pieces are on their way</p>
            <p className="mt-3 text-sm leading-relaxed text-ivory/60">
              This case is being restocked. Message us on WhatsApp if there&apos;s something specific
              you&apos;re after — we may already have it set aside.
            </p>
          </div>
        </VitrineFrame>
      </SectionShell>
    );
  }

  return (
    <SectionShell id="shop" eyebrow={eyebrow} title={title} description={description} dark={dark} glow={false}>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {filterOptions.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((f) => {
                const active = f.label === activeFilter;
                return (
                  <button
                    key={f.label}
                    type="button"
                    onClick={() => selectFilter(f.label)}
                    className={cn(
                      "rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] transition-colors",
                      active
                        ? dark
                          ? "bg-gold text-ink"
                          : "bg-ink text-ivory"
                        : dark
                          ? "border border-ivory/15 text-ivory/60 hover:border-gold hover:text-gold-light"
                          : "border border-ink/15 text-ink/70 hover:border-gold hover:text-gold-dark"
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className={cn(
                  "pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2",
                  dark ? "text-ivory/40" : "text-muted-foreground"
                )}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(pageSize);
                }}
                placeholder="Search this collection"
                className={cn(
                  "w-full rounded-full py-2.5 pl-10 pr-4 text-[13px] transition-colors focus:outline-none sm:w-56",
                  dark
                    ? "border border-ivory/15 bg-transparent text-ivory placeholder:text-ivory/40 focus:border-gold"
                    : "border border-ink/15 bg-transparent text-ink placeholder:text-muted-foreground focus:border-gold"
                )}
              />
            </div>

            <div className="relative">
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  setVisibleCount(pageSize);
                }}
                aria-label="Sort products"
                className={cn(
                  "w-full appearance-none rounded-full py-2.5 pl-5 pr-10 text-[11px] uppercase tracking-[0.14em] transition-colors focus:outline-none sm:w-auto",
                  dark
                    ? "border border-ivory/15 bg-transparent text-ivory/80 focus:border-gold"
                    : "border border-ink/15 bg-transparent text-ink/80 focus:border-gold"
                )}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-ivory text-ink">
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className={cn(
                  "pointer-events-none absolute right-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2",
                  dark ? "text-ivory/40" : "text-muted-foreground"
                )}
              />
            </div>
          </div>
        </div>

        {visible.length > 0 ? (
          <ProductGrid products={visible} variant={variant} />
        ) : (
          <p className={cn("py-16 text-center text-sm", dark ? "text-ivory/60" : "text-muted-foreground")}>
            Nothing matches yet — try a different filter or search term.
          </p>
        )}

        {hasMore && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleCount((v) => v + pageSize)}
              className={cn(
                "btn-elevate rounded-full border px-7 py-3.5 text-[12px] uppercase tracking-[0.16em] transition-colors",
                dark
                  ? "border-ivory/20 text-ivory hover:border-gold hover:text-gold-light"
                  : "border-ink/20 text-ink hover:border-gold hover:bg-gold/5 hover:text-gold-dark"
              )}
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </SectionShell>
  );
}
