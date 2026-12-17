import Image from "next/image";
import Link from "next/link";
import type { ProductDetail } from "@/types/product";
import { StarRating } from "@/components/product-review/StarRating";

interface ProductCardProps {
  product: ProductDetail;
  index: number;
}

const DEFAULT_PRODUCT_IMAGE = "/products/contoh-foto-catalog.jpg";

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID").format(amount);
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const lookNumber = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex flex-col border-b border-[#e5e5e5] pb-8">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-4/5 w-full overflow-hidden bg-[#f2f2f2]">
          <Image
            src={DEFAULT_PRODUCT_IMAGE}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />

          <span className="absolute top-3 left-3 bg-white/90 px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-[#1a1a1a] uppercase">
            Look {lookNumber}
          </span>
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#6b6b6b] uppercase">
              n atelier
            </p>
            {product.ratingAvg !== null ? (
              <div className="flex items-center gap-1.5">
                <StarRating rating={product.ratingAvg} size={14} />
                <span className="text-xs font-medium text-[#222222]">
                  {product.ratingAvg.toFixed(1)} ({product.reviewCount})
                </span>
              </div>
            ) : (
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#C9A844] uppercase">
                New Arrival
              </span>
            )}
          </div>

          <Link
            href={`/products/${product.id}`}
            className="mt-1.5 block text-lg font-medium tracking-tight text-[#1a1a1a] underline-offset-4 group-hover:underline"
          >
            {product.name}
          </Link>

          {product.description && (
            <p className="mt-1.5 text-sm leading-relaxed text-[#6b6b6b]">
              {product.description}
            </p>
          )}

          {product.topReview?.comment && (
            <blockquote className="mt-3 border-l-2 border-[#C9A844] pl-3 text-xs italic text-[#4a4a4a]">
              &ldquo;{product.topReview.comment}&rdquo;
            </blockquote>
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-[#6b6b6b] uppercase">
              Rental Rate
            </p>
            <p className="text-sm font-semibold text-[#1a1a1a]">
              Rp {formatRupiah(product.rentalPricePerDay)}
              <span className="font-normal text-[#6b6b6b]"> / day</span>
            </p>
          </div>

          <Link
            href={`/products/${product.id}`}
            className="border border-[#1a1a1a] px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#1a1a1a] uppercase transition-colors hover:bg-[#1a1a1a] hover:text-white"
          >
            View Piece
          </Link>
        </div>
      </div>
    </article>
  );
}
