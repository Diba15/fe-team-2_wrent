import Image from "next/image";
import { StarRating } from "@/components/product-review/StarRating";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface PreviewSectionProps {
  imageSrc: string;
  productName: string;
  rating: number;
  reviewCount: number;
}

export default function PreviewSection({
  imageSrc,
  productName,
  rating,
  reviewCount,
}: PreviewSectionProps) {
  return (
    <section className="text-[#222222]">
      <div className="flex h-16 w-full items-center px-5">
        <Link
        href={`/`}
        aria-label="Back to Home Page"
      >
        <ChevronLeft size={24} />
      </Link>
      </div>

      <div
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#f2f2f2]"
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

      <div className="pr-5 py-2 pl-6">
        <h1 className="text-xl font-semibold">{productName}</h1>
        <div className="mt-2 flex items-center gap-2">
          <StarRating rating={rating} size={18} />
          <span className="text-sm font-semibold">
            {rating.toFixed(1)} ({reviewCount})
          </span>
        </div>
      </div>
    </section>
  );
}
