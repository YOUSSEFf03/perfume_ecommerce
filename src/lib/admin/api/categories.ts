import type { Category } from "@/lib/api/types";
import { adminHttp } from "./http";

/** Categories have no separate admin list endpoint — the public read is unauthenticated and unfiltered. */
export function listCategories() {
  return adminHttp.get<Category[]>("categories").then((r) => r.data);
}

export interface CategoryInput {
  name: string;
  slug: string;
}

export function createCategory(input: CategoryInput) {
  return adminHttp.post<Category>("admin/categories", input).then((r) => r.data);
}

export function updateCategory(id: string, input: Partial<CategoryInput>) {
  return adminHttp.patch<Category>(`admin/categories/${id}`, input).then((r) => r.data);
}

/** Blocked by the API (409) while active products still reference this category. */
export function deleteCategory(id: string) {
  return adminHttp.delete<{ success: true }>(`admin/categories/${id}`).then((r) => r.data);
}
