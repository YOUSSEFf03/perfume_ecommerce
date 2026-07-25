"use client";

import { useState } from "react";
import { toast } from "sonner";
import { MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/shared/page-header";
import { DataTable, type DataTableColumn } from "@/components/admin/shared/data-table";
import { DeleteDialog } from "@/components/admin/shared/delete-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCategoriesQuery, useDeleteCategory } from "@/lib/admin/hooks/use-categories";
import { getFriendlyErrorMessage } from "@/lib/admin/api/errors";
import type { Category } from "@/lib/api/types";
import { CategoryFormDialog } from "./category-form-dialog";

export function CategoriesTable() {
  const categories = useCategoriesQuery();
  const deleteCategory = useDeleteCategory();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Category | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  function openCreate() {
    setEditing(undefined);
    setFormOpen(true);
  }

  function openEdit(category: Category) {
    setEditing(category);
    setFormOpen(true);
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    deleteCategory.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success("Category deleted.");
        setDeleteTarget(null);
      },
      onError: (error) => toast.error(getFriendlyErrorMessage(error)),
    });
  }

  const columns: DataTableColumn<Category>[] = [
    {
      id: "name",
      header: "Name",
      cell: (category) => <span className="font-medium text-foreground">{category.name}</span>,
    },
    {
      id: "slug",
      header: "Slug",
      cell: (category) => <code className="text-xs text-muted-foreground">{category.slug}</code>,
    },
    {
      id: "created",
      header: "Created",
      cell: (category) => (
        <span className="text-muted-foreground">{new Date(category.createdAt).toLocaleDateString()}</span>
      ),
    },
    {
      id: "actions",
      header: "",
      headClassName: "w-10",
      cell: (category) => (
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={`Actions for ${category.name}`}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <MoreHorizontal className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={() => openEdit(category)}>
              <Pencil className="size-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={() => setDeleteTarget(category)}>
              <Trash2 className="size-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Categories"
        description="Organize your product catalog."
        actions={
          <Button onClick={openCreate}>
            <Plus className="size-4" />
            New Category
          </Button>
        }
      />

      <div className="rounded-2xl border border-border bg-card p-2 shadow-sm sm:p-4">
        <DataTable
          columns={columns}
          data={categories.data}
          getRowId={(category) => category.id}
          isLoading={categories.isLoading}
          isError={categories.isError}
          error={categories.error}
          onRetry={() => categories.refetch()}
          emptyTitle="No categories yet"
          emptyDescription="Create your first category to start organizing products."
        />
      </div>

      <CategoryFormDialog open={formOpen} onOpenChange={setFormOpen} category={editing} />

      <DeleteDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`Delete "${deleteTarget?.name}"?`}
        description="Categories with active products can't be deleted — move or remove those products first."
        loading={deleteCategory.isPending}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
