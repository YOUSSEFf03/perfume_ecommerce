import { MobileNav } from "./mobile-nav";
import { UserMenu } from "./user-menu";

export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-4 lg:px-6">
      <MobileNav />
      <div className="flex-1" />
      <UserMenu />
    </header>
  );
}
