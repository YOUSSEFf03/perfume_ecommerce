import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/shared/page-header";
import { ProductForm } from "@/components/admin/products/product-form";

export const metadata: Metadata = { title: "New Product" };

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="New Product" description="Add a new product to your catalog." />
      <ProductForm mode="create" />
    </div>
  );
}
