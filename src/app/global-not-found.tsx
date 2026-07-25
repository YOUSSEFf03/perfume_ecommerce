import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Not Found",
  description: "The page you are looking for does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[oklch(0.975_0.012_75)] px-6 text-center font-sans text-[oklch(0.19_0.008_55)]">
        <h1 className="text-2xl font-medium">Page Not Found</h1>
        <p className="max-w-sm text-sm text-[oklch(0.46_0.02_60)]">
          The page you&apos;re looking for doesn&apos;t exist, or may have moved.
        </p>
        <Link
          href="/"
          className="rounded-full bg-[oklch(0.19_0.008_55)] px-7 py-3.5 text-[12px] uppercase tracking-[0.16em] text-[oklch(0.975_0.012_75)]"
        >
          Back Home
        </Link>
      </body>
    </html>
  );
}
