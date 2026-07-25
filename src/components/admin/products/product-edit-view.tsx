"use client";

import { PageHeader } from "@/components/admin/shared/page-header";
import { FormSkeleton } from "@/components/admin/shared/loading-skeleton";
import { ErrorState } from "@/components/admin/shared/error-state";
import { useProductQuery } from "@/lib/admin/hooks/use-products";
import { getFriendlyErrorMessage } from "@/lib/admin/api/errors";
import { ProductForm } from "./product-form";

export function ProductEditView({ id }: { id: string }) {
  const product = useProductQuery(id);

  return (
    <div className="space-y-6">
      <PageHeader title={product.data?.name ?? "Edit Product"} description="Update product details and images." />
      {product.isLoading && <FormSkeleton fields={5} />}
      {product.isError && (
        <ErrorState message={getFriendlyErrorMessage(product.error)} onRetry={() => product.refetch()} />
      )}
      {product.data && <ProductForm mode="edit" product={product.data} />}
    </div>
  );
}
