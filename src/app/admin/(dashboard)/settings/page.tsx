import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/shared/page-header";
import { SectionCard } from "@/components/admin/shared/section-card";
import { ChangePasswordForm } from "@/components/admin/settings/change-password-form";
import { LogoutButton } from "@/components/admin/settings/logout-button";

export const metadata: Metadata = { title: "Settings" };

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your admin account." />

      <SectionCard title="Change Password" description="Use a strong, unique password.">
        <ChangePasswordForm />
      </SectionCard>

      <SectionCard title="Session">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Sign out of the admin dashboard on this device.</p>
          <LogoutButton />
        </div>
      </SectionCard>
    </div>
  );
}
