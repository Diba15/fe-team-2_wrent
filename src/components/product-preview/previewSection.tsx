import Image from "next/image";
import { StarRating } from "@/components/product-review/StarRating";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Skeleton from "../skeleton/skeleton";
import StarRatingSkeleton from "../skeleton/starRatingSkeleton";

interface PreviewSectionProps {
  imageSrc: string;
  productName: string;
  rating: number;
  reviewCount: number;

  isLoading: boolean;
  isError: boolean;
}

export default function PreviewSection({
  imageSrc,
  productName,
  rating,
  reviewCount,
  isLoading,
  isError,
}: PreviewSectionProps) {
  return (
    <section className="text-[#222222]">
      <div className="flex h-16 w-full items-center px-5">
        <Link href={`/`} aria-label="Back to Home Page">
          <ChevronLeft size={24} />
        </Link>
      </div>

      <div
        className="relative aspect-4/5 w-full overflow-hidden bg-[#f2f2f2]"
        style={{ aspectRatio: "4 / 5" }}
      >
        <Image
          src={imageSrc}
          alt={productName}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="py-2 pr-5 pl-6">
        {isError ? (
          <p className="text-sm text-red-500">
            Failed to load product information.
          </p>
        ) : (
          <>
            {/* PRODUCT NAME */}
            <div className="flex min-h-7 items-center">
              {isLoading ? (
                <Skeleton className="h-5 w-4/5" />
              ) : (
                <h1 className="text-xl leading-7 font-semibold">
                  {productName}
                </h1>
              )}
            </div>

            {/* RATING */}
            <div className="mt-2 flex min-h-5 items-center gap-2">
              {isLoading ? (
                <>
                  <StarRatingSkeleton size={18} />

                  <Skeleton className="h-3 w-12" />
                </>
              ) : (
                <>
                  <StarRating rating={rating} size={18} />

                  <span className="text-sm leading-5 font-semibold">
                    {rating.toFixed(1)} ({reviewCount})
                  </span>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
