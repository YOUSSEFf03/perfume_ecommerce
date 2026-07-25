import type { Paginated, Product } from "@/lib/api/types";
import { adminHttp } from "./http";

export interface AdminProductListParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  featured?: boolean;
}

export function listProducts(params: AdminProductListParams = {}) {
  return adminHttp.get<Paginated<Product>>("admin/products", { params }).then((r) => r.data);
}

export function getProduct(id: string) {
  return adminHttp.get<Product>(`admin/products/${id}`).then((r) => r.data);
}

export interface ProductInput {
  name: string;
  description: string;
  price: number;
  categoryId: string;
  featured?: boolean;
  active?: boolean;
}

export function createProduct(input: ProductInput) {
  return adminHttp.post<Product>("admin/products", input).then((r) => r.data);
}

export function updateProduct(id: string, input: Partial<ProductInput>) {
  return adminHttp.patch<Product>(`admin/products/${id}`, input).then((r) => r.data);
}

/** Permanent — sets deletedAt on the backend. There is no restore/undo for this. */
export function deleteProduct(id: string) {
  return adminHttp.delete<{ success: true }>(`admin/products/${id}`).then((r) => r.data);
}

export function uploadProductImage(id: string, file: File, onProgress?: (percent: number) => void) {
  const formData = new FormData();
  formData.append("file", file);
  return adminHttp
    .post(`admin/products/${id}/images`, formData, {
      onUploadProgress: (event) => {
        if (onProgress && event.total) onProgress(Math.round((event.loaded / event.total) * 100));
      },
    })
    .then((r) => r.data);
}

export function deleteProductImage(id: string, imageId: string) {
  return adminHttp.delete<{ success: true }>(`admin/products/${id}/images/${imageId}`).then((r) => r.data);
}

export function reorderProductImages(id: string, order: string[]) {
  return adminHttp
    .patch(`admin/products/${id}/images/reorder`, { order })
    .then((r) => r.data);
}
