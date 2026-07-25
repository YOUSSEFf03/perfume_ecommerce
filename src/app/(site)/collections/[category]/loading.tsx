import { Skeleton } from "@/components/ui/skeleton";
import { ProductGridSkeleton } from "@/components/product/product-grid-skeleton";

export default function CategoryLoading() {
  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-10 lg:pt-24">
        <div className="mx-auto max-w-xl space-y-3 text-center">
          <Skeleton className="mx-auto h-3 w-24" />
          <Skeleton className="mx-auto h-10 w-56" />
          <Skeleton className="mx-auto h-4 w-64" />
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-24 rounded-full" />
          ))}
        </div>

        <div className="mt-12">
          <ProductGridSkeleton />
        </div>
      </div>
    </div>
  );
}
