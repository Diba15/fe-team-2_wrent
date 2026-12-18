"use client";

import { useRouter, useParams } from "next/navigation";
import { SectionHeader } from "./SectionHeader";
import { StarRating } from "./StarRating";
import { FitBreakdown } from "./FitBreakdown";
import { ReviewCard } from "./ReviewCard";
import type { FitStat, Review } from "./type";
import type { ProductReview } from "@/types/review";
import { dummyReviews } from "@/data/dummyReviews";
import Skeleton from "../skeleton/skeleton";
import StarRatingSkeleton from "../skeleton/starRatingSkeleton";
import ReviewCardSkeleton from "../skeleton/reviewCardSkeleton";

interface ReviewsSectionProps {
  reviews: ProductReview[];
  ratingAvg: number;
  reviewCount: number;
  previewCount?: number;
  onToggleLike?: (id: string, liked: boolean) => void;

  // LOADING STATES
  isSummaryLoading: boolean;
  isReviewsLoading: boolean;

  // ERROR STATES
  isSummaryError: boolean;
  isReviewsError: boolean;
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
  ratingAvg,
  reviewCount,
  previewCount = 1,
  onToggleLike,

  // Loading States
  isSummaryLoading,
  isReviewsLoading,

  // Error States
  isSummaryError,
  isReviewsError,
}: ReviewsSectionProps) {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  function handleViewMore() {
    router.push(`/products/${id}/reviews`);
  }

  const filteredReviews = reviews.filter(
    (review) => review.productId === Number(id),
  );
  const filteredDummyReviews = dummyReviews.filter(
    (review) => Number(review.productId) === Number(id),
  );

  return (
    <section
      aria-labelledby="reviews-title"
      className="border-t-2 border-[#e2e2e2] px-5 py-4 font-['Montserrat',sans-serif] text-[#1a1a1a]"
    >
      <SectionHeader
        id="reviews-title"
        title="Reviews"
        count={reviewCount}
        actionLabel="View More >"
        onActionClick={handleViewMore}
        isCountLoading={isSummaryLoading}
        isCountError={isSummaryError}
      />
      <div className="mb-3 flex min-h-[22px] items-center gap-2">
        {isSummaryLoading ? (
          <>
            <StarRatingSkeleton size={20} />
            <Skeleton className="h-3 w-7" />
          </>
        ) : isSummaryError ? (
          <p className="text-sm text-[#6b6b6b]">
            Failed to load rating summary.
          </p>
        ) : (
          <>
            <StarRating rating={ratingAvg} size={22} />
            <span className="text-sm font-semibold">
              {ratingAvg.toFixed(1)}
            </span>
          </>
        )}
      </div>

      <FitBreakdown stats={buildFitStats(filteredDummyReviews)} />

      <hr className="my-4 border-0 border-t border-[#e2e2e2]" />

      <div className="divide-y divide-[#e2e2e2]">
        {isReviewsLoading ? (
          Array.from({ length: previewCount }, (_, index) => (
            <ReviewCardSkeleton key={index} />
          ))
        ) : isReviewsError ? (
          <p className="text-sm text-[#6b6b6b]">Failed to load reviews.</p>
        ) : filteredReviews.length === 0 ? (
          <p className="text-sm text-[#6b6b6b]">
            Belum ada ulasan untuk produk ini.
          </p>
        ) : (
          filteredReviews
            .slice(0, previewCount)
            .map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                onToggleLike={onToggleLike}
              />
            ))
        )}
      </div>
    </section>
  );
}
