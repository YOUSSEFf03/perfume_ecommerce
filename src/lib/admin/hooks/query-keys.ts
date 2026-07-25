import type { AdminProductListParams } from "@/lib/admin/api/products";

export const adminQueryKeys = {
  products: (params?: AdminProductListParams) => ["admin", "products", params ?? {}] as const,
  product: (id: string) => ["admin", "products", "detail", id] as const,
  categories: () => ["admin", "categories"] as const,
  siteSettings: () => ["admin", "site-settings"] as const,
};
