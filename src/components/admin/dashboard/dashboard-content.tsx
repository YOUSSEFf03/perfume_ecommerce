"use client";

import Link from "next/link";
import Image from "next/image";
import { Package, FolderTree, Star, Clock, Plus, FolderPlus, Home as HomeIcon } from "lucide-react";
import { StatCard } from "@/components/admin/shared/stat-card";
import { SectionCard } from "@/components/admin/shared/section-card";
import { StatCardsSkeleton } from "@/components/admin/shared/loading-skeleton";
import { EmptyState } from "@/components/admin/shared/empty-state";
import { ErrorState } from "@/components/admin/shared/error-state";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProductsQuery } from "@/lib/admin/hooks/use-products";
import { useCategoriesQuery } from "@/lib/admin/hooks/use-categories";
import { useSiteSettingsQuery } from "@/lib/admin/hooks/use-site-settings";
import { relativeTime } from "@/lib/admin/format";
import { resolveImageUrl } from "@/lib/api/images";
import { cn } from "@/lib/utils";

interface ActivityItem {
  key: string;
  label: string;
  detail: string;
  at: string;
  href: string;
}

export function DashboardContent() {
  const latestProducts = useProductsQuery({ limit: 5 });
  const featuredCount = useProductsQuery({ featured: true, limit: 1 });
  const categories = useCategoriesQuery();
  const siteSettings = useSiteSettingsQuery();

  const isLoading =
    latestProducts.isLoading || featuredCount.isLoading || categories.isLoading || siteSettings.isLoading;
  const isError = latestProducts.isError || featuredCount.isError || categories.isError || siteSettings.isError;

  function retryAll() {
    latestProducts.refetch();
    featuredCount.refetch();
    categories.refetch();
    siteSettings.refetch();
  }

  if (isLoading) {
    return <StatCardsSkeleton />;
  }

  if (isError || !latestProducts.data || !featuredCount.data || !categories.data || !siteSettings.data) {
    return <ErrorState message="Couldn't load dashboard data." onRetry={retryAll} />;
  }

  const activity: ActivityItem[] = [
    ...latestProducts.data.data.map((product) => ({
      key: `product-${product.id}`,
      label: product.name,
      detail: product.createdAt === product.updatedAt ? "Product created" : "Product updated",
      at: product.updatedAt,
      href: `/admin/products/${product.id}`,
    })),
    ...categories.data.map((category) => ({
      key: `category-${category.id}`,
      label: category.name,
      detail: category.createdAt === category.updatedAt ? "Category created" : "Category updated",
      at: category.updatedAt,
      href: "/admin/categories",
    })),
    {
      key: "site-settings",
      label: "Homepage copy",
      detail: "Site settings updated",
      at: siteSettings.data.updatedAt,
      href: "/admin/homepage",
    },
  ]
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 6);

  const lastUpdated = activity[0]?.at;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Products" value={latestProducts.data.meta.total} icon={Package} />
        <StatCard label="Categories" value={categories.data.length} icon={FolderTree} />
        <StatCard label="Featured Products" value={featuredCount.data.meta.total} icon={Star} />
        <StatCard label="Last Updated" value={lastUpdated ? relativeTime(lastUpdated) : "—"} icon={Clock} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <SectionCard
          title="Latest Products"
          description="Recently added to your catalog"
          className="lg:col-span-2"
          actions={
            <Link href="/admin/products" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
              View all
            </Link>
          }
        >
          {latestProducts.data.data.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No products yet"
              description="Create your first product to get started."
            />
          ) : (
            <ul className="divide-y divide-border">
              {latestProducts.data.data.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="flex items-center gap-3 py-3 first:pt-0 last:pb-0 hover:opacity-80"
                  >
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-muted">
                      {product.images[0] && (
                        <Image
                          src={resolveImageUrl(product.images[0].path)}
                          alt=""
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.category.name}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {product.featured && <Badge variant="secondary">Featured</Badge>}
                      <Badge variant={product.active ? "default" : "outline"}>
                        {product.active ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Quick Actions">
            <div className="flex flex-col gap-2">
              <Link href="/admin/products/new" className={cn(buttonVariants(), "justify-start")}>
                <Plus className="size-4" />
                New Product
              </Link>
              <Link
                href="/admin/categories"
                className={cn(buttonVariants({ variant: "outline" }), "justify-start")}
              >
                <FolderPlus className="size-4" />
                New Category
              </Link>
              <Link href="/admin/homepage" className={cn(buttonVariants({ variant: "outline" }), "justify-start")}>
                <HomeIcon className="size-4" />
                Edit Homepage
              </Link>
            </div>
          </SectionCard>

          <SectionCard title="Recent Activity">
            {activity.length === 0 ? (
              <EmptyState icon={Clock} title="No activity yet" />
            ) : (
              <ul className="space-y-3">
                {activity.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href} className="block hover:opacity-80">
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.detail} · {relativeTime(item.at)}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
