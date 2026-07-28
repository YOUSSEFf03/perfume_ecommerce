import { Hero } from "@/components/sections/hero";
import { Categories } from "@/components/sections/categories";
import { ProductGallery } from "@/components/sections/product-gallery";
import { About } from "@/components/sections/about";
import { Testimonials } from "@/components/sections/testimonials";
import { InstagramGallery } from "@/components/sections/instagram-gallery";
import { Contact } from "@/components/sections/contact";
import { getCategories } from "@/lib/api/categories";
import { getFeaturedProducts } from "@/lib/api/products";

export default async function Home() {
  const [categories, featuredProducts] = await Promise.all([
    getCategories(),
    getFeaturedProducts({ limit: 8 }),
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
