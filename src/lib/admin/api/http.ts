import axios, { AxiosError } from "axios";
import { AdminApiError } from "./errors";

interface BackendErrorBody {
  message?: string | string[];
  error?: string;
}

/**
 * Talks to this app's own /api/admin/* BFF routes (never the NestJS API directly),
 * so the admin JWT stays in an httpOnly cookie and is never exposed to page JS.
 */
export const adminHttp = axios.create({
  baseURL: "/api/admin",
});

adminHttp.interceptors.response.use(
  (response) => response,
  (error: AxiosError<BackendErrorBody>) => {
    const status = error.response?.status ?? 0;
    const data = error.response?.data;
    const message = Array.isArray(data?.message)
      ? data.message.join(", ")
      : (data?.message ?? error.message ?? "Something went wrong.");

    if (status === 401 && typeof window !== "undefined") {
      const from = window.location.pathname + window.location.search;
      if (!window.location.pathname.startsWith("/admin/login")) {
        window.location.assign(`/admin/login?from=${encodeURIComponent(from)}`);
      }
    }

    return Promise.reject(new AdminApiError(message, status));
  },
);
