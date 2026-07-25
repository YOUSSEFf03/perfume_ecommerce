"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as productsApi from "@/lib/admin/api/products";
import { adminQueryKeys } from "./query-keys";

export function useProductsQuery(params: productsApi.AdminProductListParams) {
  return useQuery({
    queryKey: adminQueryKeys.products(params),
    queryFn: () => productsApi.listProducts(params),
    placeholderData: (previous) => previous,
  });
}

export function useProductQuery(id: string | undefined) {
  return useQuery({
    queryKey: adminQueryKeys.product(id ?? ""),
    queryFn: () => productsApi.getProduct(id as string),
    enabled: Boolean(id),
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productsApi.createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
    },
  });
}

export function useUpdateProduct(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Partial<productsApi.ProductInput>) => productsApi.updateProduct(id, input),
    onSuccess: (data) => {
      queryClient.setQueryData(adminQueryKeys.product(id), data);
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productsApi.deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
    },
  });
}

export function useUploadProductImage(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ file, onProgress }: { file: File; onProgress?: (percent: number) => void }) =>
      productsApi.uploadProductImage(id, file, onProgress),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.product(id) });
    },
  });
}

export function useDeleteProductImage(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (imageId: string) => productsApi.deleteProductImage(id, imageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.product(id) });
    },
  });
}

export function useReorderProductImages(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (order: string[]) => productsApi.reorderProductImages(id, order),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.product(id) });
    },
  });
}
