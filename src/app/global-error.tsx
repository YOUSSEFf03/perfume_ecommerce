"use client";

import "./globals.css";

export default function GlobalError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[oklch(0.975_0.012_75)] px-6 text-center font-sans text-[oklch(0.19_0.008_55)]">
        <h1 className="text-2xl font-medium">Quick Chic is temporarily unavailable</h1>
        <p className="max-w-sm text-sm text-[oklch(0.46_0.02_60)]">
          Something went wrong loading the site. Please try again shortly.
        </p>
        <button
          onClick={() => unstable_retry()}
          className="rounded-full bg-[oklch(0.19_0.008_55)] px-7 py-3.5 text-[12px] uppercase tracking-[0.16em] text-[oklch(0.975_0.012_75)]"
        >
          Try Again
        </button>
      </body>
    </html>
  );
}
