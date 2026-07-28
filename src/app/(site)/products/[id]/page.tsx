import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight, MessageCircle } from "lucide-react";
import { getProduct, getProducts } from "@/lib/api/products";
import { getSiteSettings, FALLBACK_SITE_SETTINGS } from "@/lib/api/site-settings";
import { resolveImageUrl } from "@/lib/api/images";
import { ApiError } from "@/lib/api/client";
import { ProductArt } from "@/components/product/product-art";
import { ProductGrid } from "@/components/product/product-grid";
import { SparkleDivider } from "@/components/ui/sparkle-divider";
import { productInquiryLink } from "@/lib/whatsapp";
import { idToArtVariant } from "@/lib/utils";

type Params = Promise<{ id: string }>;

async function loadProduct(id: string) {
  try {
    return await getProduct(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await loadProduct(id);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { id } = await params;
  const product = await loadProduct(id);
  if (!product) notFound();

  const [relatedResult, settings] = await Promise.all([
    getProducts({ category: product.category.slug, limit: 5 }).catch(() => ({
      data: [],
      meta: { total: 0, page: 1, limit: 5, totalPages: 0 },
    })),
    getSiteSettings().catch(() => FALLBACK_SITE_SETTINGS),
  ]);
  const related = relatedResult.data.filter((p) => p.id !== product.id).slice(0, 4);
  const artVariant = idToArtVariant(product.id);

  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-gold-dark">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href={`/collections/${product.category.slug}`} className="hover:text-gold-dark">
            {product.category.name}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 py-12 lg:grid-cols-2 lg:px-10 lg:py-16">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-border">
            {product.images[0] ? (
              <Image
                src={resolveImageUrl(product.images[0].path)}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                priority
                className="object-cover"
              />
            ) : (
              <ProductArt category={product.category.slug} variant={artVariant} className="h-full w-full" />
            )}
          </div>
          <div className="mt-4 grid grid-cols-4 gap-4">
            {product.images.length > 0 ? (
              product.images.slice(0, 4).map((image) => (
                <div key={image.id} className="relative aspect-square overflow-hidden rounded-xl border border-border">
                  <Image
                    src={resolveImageUrl(image.path)}
                    alt={product.name}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              ))
            ) : (
              ([0, 1, 2, 3] as const).map((variant) => (
                <div key={variant} className="relative overflow-hidden rounded-xl border border-border">
                  <ProductArt category={product.category.slug} variant={variant} className="h-full w-full" />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Details */}
        <div>
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold-dark">
            {product.category.name}
          </span>
          <h1 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-xl font-medium text-ink">${product.price.toFixed(2)}</p>
          <p className="mt-6 whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <a
            href={productInquiryLink(settings.whatsappNumber, product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-dark sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Order on WhatsApp
          </a>

          <SparkleDivider className="my-8 justify-start" />
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-border bg-beige/40 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
                You May Also Like
              </span>
              <h2 className="mt-4 font-display text-3xl text-ink">Related Pieces</h2>
            </div>
            <div className="mt-12">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
