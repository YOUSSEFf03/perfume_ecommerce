"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/lib/admin/hooks/use-auth";
import { ADMIN_LOGIN_PATH } from "@/lib/admin/auth/constants";

export function LogoutButton() {
  const router = useRouter();
  const logout = useLogout();

  function handleLogout() {
    logout.mutate(undefined, {
      onSuccess: () => {
        router.replace(ADMIN_LOGIN_PATH);
        router.refresh();
      },
      onError: () => toast.error("Couldn't log out. Please try again."),
    });
  }

  return (
    <Button variant="outline" onClick={handleLogout} disabled={logout.isPending}>
      <LogOut className="size-4" />
      Log out
    </Button>
  );
}
