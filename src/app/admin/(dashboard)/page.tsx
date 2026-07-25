import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/shared/page-header";
import { DashboardContent } from "@/components/admin/dashboard/dashboard-content";

export const metadata: Metadata = { title: "Dashboard" };

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description="An overview of your storefront." />
      <DashboardContent />
    </div>
  );
}
