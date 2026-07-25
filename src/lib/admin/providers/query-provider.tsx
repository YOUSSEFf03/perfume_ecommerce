"use client";

import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AdminApiError } from "@/lib/admin/api/errors";

function shouldRetry(failureCount: number, error: unknown): boolean {
  if (error instanceof AdminApiError && [401, 403, 404, 409].includes(error.status)) {
    return false;
  }
  return failureCount < 2;
}

export function AdminQueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: shouldRetry,
            refetchOnWindowFocus: false,
          },
          mutations: {
            retry: false,
          },
        },
      }),
  );

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
