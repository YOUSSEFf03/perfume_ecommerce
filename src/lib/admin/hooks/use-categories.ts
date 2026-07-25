"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as categoriesApi from "@/lib/admin/api/categories";
import { adminQueryKeys } from "./query-keys";

export function useCategoriesQuery() {
  return useQuery({
    queryKey: adminQueryKeys.categories(),
    queryFn: categoriesApi.listCategories,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: categoriesApi.createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.categories() });
    },
  });
}

export function useUpdateCategory(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Partial<categoriesApi.CategoryInput>) => categoriesApi.updateCategory(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.categories() });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: categoriesApi.deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.categories() });
    },
  });
}
