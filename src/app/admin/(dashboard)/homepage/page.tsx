import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/shared/page-header";
import { SiteSettingsForm } from "@/components/admin/homepage/site-settings-form";

export const metadata: Metadata = { title: "Homepage" };

export default function AdminHomepagePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Homepage" description="Edit the copy and imagery on your public homepage." />
      <SiteSettingsForm />
    </div>
  );
}
