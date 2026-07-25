import type { Metadata } from "next";
import { CategoriesTable } from "@/components/admin/categories/categories-table";

export const metadata: Metadata = { title: "Categories" };

export default function AdminCategoriesPage() {
  return <CategoriesTable />;
}
