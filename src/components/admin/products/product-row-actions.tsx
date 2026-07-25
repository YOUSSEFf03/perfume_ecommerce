"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { MoreHorizontal, Pencil, Power, PowerOff, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DeleteDialog } from "@/components/admin/shared/delete-dialog";
import { useDeleteProduct, useUpdateProduct } from "@/lib/admin/hooks/use-products";
import { getFriendlyErrorMessage } from "@/lib/admin/api/errors";
import type { Product } from "@/lib/api/types";

export function ProductRowActions({ product }: { product: Product }) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const updateProduct = useUpdateProduct(product.id);
  const deleteProduct = useDeleteProduct();

  function toggleActive() {
    // Send the full field set, not just `active`: the backend's UpdateProductDto declares
    // class-field defaults (featured = false, active = true), and NestJS's plainToInstance
    // applies those defaults to any field missing from the request body — so a true partial
    // update like `{ active: false }` would silently reset `featured` back to false too.
    updateProduct.mutate(
      {
        name: product.name,
        description: product.description,
        categoryId: product.categoryId,
        featured: product.featured,
        active: !product.active,
      },
      {
        onSuccess: () => toast.success(product.active ? "Product deactivated." : "Product activated."),
        onError: (error) => toast.error(getFriendlyErrorMessage(error)),
      },
    );
  }

  function confirmDelete() {
    deleteProduct.mutate(product.id, {
      onSuccess: () => {
        toast.success("Product deleted permanently.");
        setDeleteOpen(false);
      },
      onError: (error) => toast.error(getFriendlyErrorMessage(error)),
    });
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Actions for ${product.name}`}
          className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <MoreHorizontal className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem render={<Link href={`/admin/products/${product.id}`} />}>
            <Pencil className="size-4" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem disabled={updateProduct.isPending} onClick={toggleActive}>
            {product.active ? <PowerOff className="size-4" /> : <Power className="size-4" />}
            {product.active ? "Deactivate" : "Activate"}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="size-4" />
            Delete forever
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete "${product.name}"?`}
        description="This permanently removes the product and cannot be undone. If you just want to hide it from the storefront, use Deactivate instead."
        loading={deleteProduct.isPending}
        onConfirm={confirmDelete}
      />
    </>
  );
}
