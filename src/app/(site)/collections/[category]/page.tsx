import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionsBrowser } from "@/components/collections/collections-browser";
import { PerfumeCollectionPage } from "@/components/collections/perfume/perfume-collection-page";
import { MakeupCollectionPage } from "@/components/collections/makeup/makeup-collection-page";
import { FashionCollectionPage } from "@/components/collections/fashion/fashion-collection-page";
import { JewelryCollectionPage } from "@/components/collections/jewelry/jewelry-collection-page";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { getCategoryBlurb } from "@/lib/category-content";
import { getCategories } from "@/lib/api/categories";
import { getProducts } from "@/lib/api/products";

type Params = Promise<{ category: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const categories = await getCategories().catch(() => []);
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: category.name,
    description: `Shop ${category.name} at Quick Chic — ${getCategoryBlurb(category.slug, category.name)}`,
  };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { category: slug } = await params;
  const categories = await getCategories().catch(() => []);
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const products = await getProducts({ category: slug, limit: 100 }).catch(() => ({
    data: [],
    meta: { total: 0, page: 1, limit: 100, totalPages: 0 },
  }));

  if (slug === "perfume") {
    return <PerfumeCollectionPage categories={categories} products={products.data} />;
  }
  if (slug === "makeup") {
    return <MakeupCollectionPage categories={categories} products={products.data} />;
  }
  if (slug === "fashion") {
    return <FashionCollectionPage categories={categories} products={products.data} />;
  }
  if (slug === "jewelry") {
    return <JewelryCollectionPage categories={categories} products={products.data} />;
  }

  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-10 lg:pt-24">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
            Quick Chic
          </span>
          <h1 className="mt-4 font-display text-4xl text-ink sm:text-5xl">
            {category.name}
          </h1>
          <SparkleDivider className="mt-6" />
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            {getCategoryBlurb(category.slug, category.name)}
          </p>
        </div>

        <div className="mt-14">
          <CollectionsBrowser categories={categories} currentSlug={slug} products={products.data} />
        </div>
      </div>
    </div>
  );
}
