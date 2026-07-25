import { LayoutDashboard, Package, FolderTree, Home, Settings, type LucideIcon } from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const adminNavItems: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: FolderTree },
  { label: "Homepage", href: "/admin/homepage", icon: Home },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];
