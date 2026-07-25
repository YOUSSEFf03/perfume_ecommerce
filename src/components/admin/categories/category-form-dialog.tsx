"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categorySchema, categoryDefaultValues, type CategoryFormValues } from "@/lib/admin/validation/category";
import { useCreateCategory, useUpdateCategory } from "@/lib/admin/hooks/use-categories";
import { getFriendlyErrorMessage } from "@/lib/admin/api/errors";
import type { Category } from "@/lib/api/types";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function CategoryFormDialog({
  open,
  onOpenChange,
  category,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: Category;
}) {
  const isEdit = Boolean(category);
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory(category?.id ?? "");

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: category ? { name: category.name, slug: category.slug } : categoryDefaultValues,
  });

  useEffect(() => {
    if (open) {
      reset(category ? { name: category.name, slug: category.slug } : categoryDefaultValues);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- seeds local UI state alongside RHF's reset()
      setSlugTouched(isEdit);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, category]);

  const name = useWatch({ control, name: "name" });
  useEffect(() => {
    if (!slugTouched) setValue("slug", slugify(name ?? ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, slugTouched]);

  function onSubmit(values: CategoryFormValues) {
    const onSuccess = () => {
      toast.success(isEdit ? "Category updated." : "Category created.");
      onOpenChange(false);
    };
    const onError = (error: unknown) => toast.error(getFriendlyErrorMessage(error));

    if (isEdit) {
      updateCategory.mutate(values, { onSuccess, onError });
    } else {
      createCategory.mutate(values, { onSuccess, onError });
    }
  }

  const isSaving = createCategory.isPending || updateCategory.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Category" : "New Category"}</DialogTitle>
          <DialogDescription>
            {isEdit ? "Update this category's name and slug." : "Categories organize your product catalog."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="category-name">Name</Label>
            <Input id="category-name" aria-invalid={!!errors.name} {...register("name")} />
            {errors.name && (
              <p role="alert" className="text-xs text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="category-slug">Slug</Label>
            <Input
              id="category-slug"
              aria-invalid={!!errors.slug}
              {...register("slug", {
                onChange: () => setSlugTouched(true),
              })}
            />
            {errors.slug && (
              <p role="alert" className="text-xs text-destructive">
                {errors.slug.message}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving && <Loader2 className="size-4 animate-spin" />}
              {isEdit ? "Save Changes" : "Create Category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
