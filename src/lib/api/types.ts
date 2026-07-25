export interface Category {
  id: string;
  name: string;
  slug: string;
  /** Active, non-deleted product count — 0 means the category has nothing to show yet. */
  productCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  productId: string;
  path: string;
  position: number;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  category: Category;
  featured: boolean;
  active: boolean;
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  id: number;
  heroTitle: string;
  heroSubtitle: string;
  heroImagePath: string | null;
  whatsappNumber: string;
  browseCollectionText: string;
  updatedAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Paginated<T> {
  data: T[];
  meta: PaginationMeta;
}

export type ProductQueryParams = {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  featured?: boolean;
};
