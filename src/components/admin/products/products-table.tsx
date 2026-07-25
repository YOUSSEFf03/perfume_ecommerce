"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ImageOff, Plus } from "lucide-react";
import { SearchInput } from "@/components/admin/shared/search-input";
import { PaginationBar } from "@/components/admin/shared/pagination-bar";
import { DataTable, type DataTableColumn } from "@/components/admin/shared/data-table";
import { PageHeader } from "@/components/admin/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProductsQuery } from "@/lib/admin/hooks/use-products";
import { useCategoriesQuery } from "@/lib/admin/hooks/use-categories";
import { resolveImageUrl } from "@/lib/api/images";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/api/types";
import { ProductRowActions } from "./product-row-actions";

const PAGE_SIZE = 10;
const ALL_CATEGORIES = "all";
const FEATURED_OPTIONS = {
  all: "all",
  featured: "featured",
  not_featured: "not_featured",
} as const;

export function ProductsTable() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [categorySlug, setCategorySlug] = useState<string>(ALL_CATEGORIES);
  const [featuredFilter, setFeaturedFilter] = useState<string>(FEATURED_OPTIONS.all);

  const categories = useCategoriesQuery();
  const products = useProductsQuery({
    page,
    limit: PAGE_SIZE,
    search: search || undefined,
    category: categorySlug === ALL_CATEGORIES ? undefined : categorySlug,
    featured:
      featuredFilter === FEATURED_OPTIONS.featured
        ? true
        : featuredFilter === FEATURED_OPTIONS.not_featured
          ? false
          : undefined,
  });

  const columns: DataTableColumn<Product>[] = [
    {
      id: "image",
      header: "",
      headClassName: "w-14",
      cell: (product) => (
        <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-muted">
          {product.images[0] ? (
            <Image
              src={resolveImageUrl(product.images[0].path)}
              alt=""
              fill
              sizes="40px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageOff className="size-4" />
            </div>
          )}
        </div>
      ),
    },
    {
      id: "name",
      header: "Name",
      cell: (product) => (
        <Link href={`/admin/products/${product.id}`} className="font-medium text-foreground hover:underline">
          {product.name}
        </Link>
      ),
    },
    {
      id: "category",
      header: "Category",
      cell: (product) => <span className="text-muted-foreground">{product.category.name}</span>,
    },
    {
      id: "price",
      header: "Price",
      cell: (product) => <span className="text-foreground">${product.price.toFixed(2)}</span>,
    },
    {
      id: "featured",
      header: "Featured",
      cell: (product) =>
        product.featured ? <Badge variant="secondary">Featured</Badge> : <span className="text-muted-foreground">—</span>,
    },
    {
      id: "status",
      header: "Status",
      cell: (product) => (
        <Badge variant={product.active ? "default" : "outline"}>{product.active ? "Active" : "Inactive"}</Badge>
      ),
    },
    {
      id: "created",
      header: "Created",
      cell: (product) => (
        <span className="text-muted-foreground">{new Date(product.createdAt).toLocaleDateString()}</span>
      ),
    },
    {
      id: "actions",
      header: "",
      headClassName: "w-10",
      cell: (product) => <ProductRowActions product={product} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage your catalog."
        actions={
          <Link href="/admin/products/new" className={cn(buttonVariants())}>
            <Plus className="size-4" />
            New Product
          </Link>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput value={search} onChange={(value) => { setSearch(value); setPage(1); }} placeholder="Search products…" className="sm:max-w-xs" />

        <Select
          value={categorySlug}
          onValueChange={(value) => {
            setCategorySlug(value as string);
            setPage(1);
          }}
        >
          <SelectTrigger className="sm:w-44">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_CATEGORIES}>All categories</SelectItem>
            {categories.data?.map((category) => (
              <SelectItem key={category.id} value={category.slug}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={featuredFilter}
          onValueChange={(value) => {
            setFeaturedFilter(value as string);
            setPage(1);
          }}
        >
          <SelectTrigger className="sm:w-44">
            <SelectValue placeholder="Featured" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={FEATURED_OPTIONS.all}>All products</SelectItem>
            <SelectItem value={FEATURED_OPTIONS.featured}>Featured only</SelectItem>
            <SelectItem value={FEATURED_OPTIONS.not_featured}>Not featured</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-2xl border border-border bg-card p-2 shadow-sm sm:p-4">
        <DataTable
          columns={columns}
          data={products.data?.data}
          getRowId={(product) => product.id}
          isLoading={products.isLoading}
          isError={products.isError}
          error={products.error}
          onRetry={() => products.refetch()}
          emptyTitle="No products found"
          emptyDescription="Try adjusting your filters, or create a new product."
        />
        {products.data && products.data.data.length > 0 && (
          <div className="px-2 pt-4 sm:px-0">
            <PaginationBar meta={products.data.meta} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  );
}
