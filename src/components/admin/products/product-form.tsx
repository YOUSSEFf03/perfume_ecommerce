"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SectionCard } from "@/components/admin/shared/section-card";
import { UploadDropzone } from "@/components/admin/shared/upload-dropzone";
import { productSchema, productDefaultValues, type ProductFormValues } from "@/lib/admin/validation/product";
import { useCategoriesQuery } from "@/lib/admin/hooks/use-categories";
import {
  useCreateProduct,
  useUpdateProduct,
  useUploadProductImage,
  useDeleteProductImage,
  useReorderProductImages,
} from "@/lib/admin/hooks/use-products";
import { getFriendlyErrorMessage } from "@/lib/admin/api/errors";
import { resolveImageUrl } from "@/lib/api/images";
import type { Product } from "@/lib/api/types";

export function ProductForm({ mode, product }: { mode: "create" | "edit"; product?: Product }) {
  const router = useRouter();
  const categories = useCategoriesQuery();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct(product?.id ?? "");
  const uploadImage = useUploadProductImage(product?.id ?? "");
  const deleteImage = useDeleteProductImage(product?.id ?? "");
  const reorderImages = useReorderProductImages(product?.id ?? "");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: product
      ? {
          name: product.name,
          description: product.description,
          price: product.price,
          categoryId: product.categoryId,
          featured: product.featured,
          active: product.active,
        }
      : productDefaultValues,
  });

  function onSubmit(values: ProductFormValues) {
    if (mode === "create") {
      createProduct.mutate(values, {
        onSuccess: (created) => {
          toast.success("Product created — now add some images.");
          router.replace(`/admin/products/${created.id}`);
        },
        onError: (error) => toast.error(getFriendlyErrorMessage(error)),
      });
    } else {
      updateProduct.mutate(values, {
        onSuccess: () => toast.success("Product updated."),
        onError: (error) => toast.error(getFriendlyErrorMessage(error)),
      });
    }
  }

  const isSaving = createProduct.isPending || updateProduct.isPending;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <SectionCard title="Details">
        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="name">Name</Label>
            <Input id="name" aria-invalid={!!errors.name} {...register("name")} />
            {errors.name && (
              <p role="alert" className="text-xs text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" rows={5} aria-invalid={!!errors.description} {...register("description")} />
            {errors.description && (
              <p role="alert" className="text-xs text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="price">Price</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              min="0"
              inputMode="decimal"
              aria-invalid={!!errors.price}
              {...register("price", { valueAsNumber: true })}
            />
            {errors.price && (
              <p role="alert" className="text-xs text-destructive">
                {errors.price.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="categoryId">Category</Label>
            <Controller
              control={control}
              name="categoryId"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="categoryId" className="w-full" aria-invalid={!!errors.categoryId}>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.data?.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.categoryId && (
              <p role="alert" className="text-xs text-destructive">
                {errors.categoryId.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-foreground">Featured</p>
              <p className="text-xs text-muted-foreground">Show this product in the homepage&apos;s featured section.</p>
            </div>
            <Controller
              control={control}
              name="featured"
              render={({ field }) => <Switch checked={field.value} onCheckedChange={field.onChange} />}
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-foreground">Active</p>
              <p className="text-xs text-muted-foreground">Visible in the public storefront when active.</p>
            </div>
            <Controller
              control={control}
              name="active"
              render={({ field }) => <Switch checked={field.value} onCheckedChange={field.onChange} />}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Images" description="JPEG, PNG or WEBP — drag to reorder.">
        <UploadDropzone
          images={product?.images.map((image) => ({ id: image.id, url: resolveImageUrl(image.path) })) ?? []}
          disabled={mode === "create"}
          disabledHint="Save the product first to start uploading images."
          onUpload={(file, onProgress) =>
            uploadImage.mutateAsync(
              { file, onProgress },
              { onError: (error) => toast.error(getFriendlyErrorMessage(error)) },
            )
          }
          onDeleteExisting={(imageId) =>
            deleteImage.mutateAsync(imageId, {
              onError: (error) => toast.error(getFriendlyErrorMessage(error)),
            })
          }
          onReorder={(order) =>
            reorderImages.mutate(order, {
              onError: (error) => toast.error(getFriendlyErrorMessage(error)),
            })
          }
        />
      </SectionCard>

      <div className="flex items-center justify-end gap-3">
        <Button type="button" variant="outline" onClick={() => router.push("/admin/products")}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving && <Loader2 className="size-4 animate-spin" />}
          {mode === "create" ? "Create Product" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
