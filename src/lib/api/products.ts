import { apiFetch } from "./client";
import type { Paginated, Product, ProductQueryParams } from "./types";

export function getProducts(params: ProductQueryParams = {}) {
  return apiFetch<Paginated<Product>>("products", { searchParams: params });
}

export function getFeaturedProducts(params: ProductQueryParams = {}) {
  return apiFetch<Paginated<Product>>("featured-products", { searchParams: params });
}

export function getProduct(id: string) {
  return apiFetch<Product>(`products/${encodeURIComponent(id)}`);
}
