import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/auth/login-form";

export const metadata: Metadata = {
  title: "Log in",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const redirectTo = from && from.startsWith("/admin") ? from : "/admin";

  return (
    <div className="flex min-h-dvh items-center justify-center bg-muted/40 px-4">
      <LoginForm redirectTo={redirectTo} />
    </div>
  );
}
