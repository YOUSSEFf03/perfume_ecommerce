import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Categories } from "@/components/sections/categories";
import { ProductGallery } from "@/components/sections/product-gallery";
import { About } from "@/components/sections/about";
import { Testimonials } from "@/components/sections/testimonials";
import { InstagramGallery } from "@/components/sections/instagram-gallery";
import { Contact } from "@/components/sections/contact";
import { PerfumeHomePage } from "@/components/home/perfume-home-page";
import { getCategories } from "@/lib/api/categories";
import { getFeaturedProducts, getProducts } from "@/lib/api/products";
import { PERFUME_ONLY_MODE } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  if (!PERFUME_ONLY_MODE) return {};
  return {
    title: "Luxury Perfumes, Hand-Selected",
    description:
      "A private edit of rare eau de parfums and mists, chosen for how they linger. Message us on WhatsApp to make one yours.",
  };
}

export default async function Home() {
  if (PERFUME_ONLY_MODE) {
    const products = await getProducts({ category: "perfume", limit: 100 }).catch(() => ({
      data: [],
      meta: { total: 0, page: 1, limit: 100, totalPages: 0 },
    }));
    return <PerfumeHomePage products={products.data} />;
  }

  const [categories, featuredProducts] = await Promise.all([
    getCategories().catch(() => []),
    getFeaturedProducts({ limit: 8 }).catch(() => ({
      data: [],
      meta: { total: 0, page: 1, limit: 8, totalPages: 0 },
    })),
  ]);

  return (
    <>
      <Hero />
      <Categories categories={categories} />
      {featuredProducts.data.length > 0 && <ProductGallery products={featuredProducts.data} />}
      <About />
      <Testimonials />
      <InstagramGallery />
      <Contact />
    </>
  );
}
