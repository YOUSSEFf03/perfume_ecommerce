import { API_BASE_URL } from "./config";

/** Resolves a backend-relative path (e.g. "/uploads/products/abc.png") to an absolute URL. */
export function resolveImageUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${API_BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}
