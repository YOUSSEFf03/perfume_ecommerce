"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-28 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h1 className="mt-6 font-display text-3xl text-ink">Something went wrong</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        We couldn&apos;t load this page — the Quick Chic showroom may be briefly
        unreachable. Please try again in a moment.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={() => unstable_retry()}
          className="btn-elevate inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[12px] uppercase tracking-[0.16em] text-ivory hover:bg-gold-dark"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="btn-elevate inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-[12px] uppercase tracking-[0.16em] text-ink hover:border-gold hover:text-gold-dark"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}
