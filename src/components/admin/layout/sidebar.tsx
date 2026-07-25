import Image from "next/image";
import Link from "next/link";
import { NavLinks } from "./nav-links";

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
        <Link href="/admin" className="flex items-center gap-2.5">
          <span className="relative block size-8 shrink-0">
            <Image src="/brand/logo-mark.png" alt="" fill sizes="32px" className="object-contain" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">Quick Chic Admin</span>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <NavLinks />
      </div>
    </aside>
  );
}
