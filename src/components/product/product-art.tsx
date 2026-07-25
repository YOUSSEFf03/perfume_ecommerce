import Image from "next/image";
import { cn } from "@/lib/utils";

const CATEGORY_IMAGES: Record<string, string> = {
  perfume: "/images/perfume.png",
  makeup: "/images/makeup.png",
  fashion: "/images/fashion.png",
  jewelry: "/images/jewelry.png",
};

export function ProductArt({
  category,
  className,
}: {
  /** Category slug, e.g. "perfume" — falls back to a generic collection photo for unrecognized slugs. */
  category: string;
  variant?: 0 | 1 | 2 | 3;
  className?: string;
}) {
  const src = CATEGORY_IMAGES[category] ?? "/images/perfume.png";

  return (
    <Image
      src={src}
      alt={`${category} collection`}
      fill
      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
      className={cn("object-cover", className)}
    />
  );
}
