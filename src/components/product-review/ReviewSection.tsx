"use client";

import { useRouter, useParams } from "next/navigation";
import { SectionHeader } from "./SectionHeader";
import { StarRating } from "./StarRating";
import { FitBreakdown } from "./FitBreakdown";
import { ReviewCard } from "./ReviewCard";
import type { FitStat, Review } from "./type";

interface ReviewsSectionProps {
  reviews: Review[];
  totalReviews?: number;
  previewCount?: number;
  onToggleLike?: (id: string, liked: boolean) => void;
}

function buildFitStats(reviews: Review[]): FitStat[] {
  const count = (fit: Review["fit"]) =>
    reviews.filter((r) => r.fit === fit).length;
  return [
    { key: "small", label: "Small", count: count("small") },
    {
      key: "true_to_size",
      label: "True to Size",
      count: count("true_to_size"),
    },
    { key: "large", label: "Large", count: count("large") },
  ];
}

export function ReviewsSection({
  reviews,
  totalReviews,
  previewCount = 1,
  onToggleLike,
}: ReviewsSectionProps) {
  const total = totalReviews ?? reviews.length;
  const average =
    reviews.length === 0
      ? 0
      : reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  function handleViewMore() {
    router.push(`/products/${id}/reviews`);
  }

  return (
    <section
      aria-labelledby="reviews-title"
      className="border-t-2 border-[#e2e2e2] px-5 py-4 font-['Montserrat',sans-serif] text-[#1a1a1a]"
    >
      <SectionHeader
        id="reviews-title"
        title="Reviews"
        count={total}
        actionLabel={total > previewCount ? "View More >" : undefined}
        onActionClick={handleViewMore}
      />

      {reviews.length === 0 ? (
        <p className="text-sm text-[#6b6b6b]">
          Belum ada ulasan untuk produk ini.
        </p>
      ) : (
        <>
          <div className="mb-3 flex items-center gap-2">
            <StarRating rating={average} size={22} />
            <span className="text-sm font-semibold">{average.toFixed(1)}</span>
          </div>

          <FitBreakdown stats={buildFitStats(reviews)} />

          <hr className="my-4 border-0 border-t border-[#e2e2e2]" />

          <div className="divide-y divide-[#e2e2e2]">
            {[...reviews]
              .sort((a, b) => b.rating - a.rating || b.likes - a.likes)
              .slice(0, previewCount)
              .map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  onToggleLike={onToggleLike}
                />
              ))}
          </div>
        </>
      )}
    </section>
  );
}
