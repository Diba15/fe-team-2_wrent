import { StarRating } from "@/components/product-review/StarRating";
import { FitBreakdown } from "@/components/product-review/FitBreakdown";
import AddReview from "@/components/review-page/addReview";
import type { FitStat, Review } from "@/components/product-review/type";
import Skeleton from "../skeleton/skeleton";
import StarRatingSkeleton from "../skeleton/starRatingSkeleton";

interface ReviewSummaryProps {
  // FIT SCALE SOURCE
  reviews: Review[];
  ratingAvg: number | null;

  // LOADING AND ERROR STATES
  isLoading: boolean;
  isError: boolean;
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

export default function ReviewSummary({
  reviews,
  ratingAvg,
  isLoading,
  isError,
}: ReviewSummaryProps) {
  const fitStats = buildFitStats(reviews);
  const rating = ratingAvg ?? 0;

  return (
    <div>
      {/* AVERAGE REVIEW */}
      <div className="flex justify-between px-6 pt-4 pb-2">
        <div className="flex min-h-8 items-center gap-4">
          {isLoading ? (
            <>
              <Skeleton className="h-6 w-9" />
              <StarRatingSkeleton size={20} />
            </>
          ) : isError ? (
            <p className="text-sm text-[#6b6b6b]">
              Failed to load rating.
            </p>
          ) : (
            <>
              <p className="text-2xl leading-8 font-bold">
                {rating.toFixed(1)}
              </p>

              <StarRating rating={rating} size={20} />
            </>
          )}
        </div>

        <AddReview />
      </div>

      {/* FIT SCALE */}
      <h2 className="px-6 py-1 font-semibold">Fit Scale</h2>

      <div
        className="
            px-6 py-1
            [&>div]:grid
            [&>div]:grid-cols-3
            [&>div]:gap-4
            [&>div>div]:grid-cols-1
            [&>div>div]:gap-1
            [&>div>div>span:first-child]:order-3
            [&>div>div>div]:order-2
            [&>div>div>span:last-child]:order-1
            [&>div>div>span:last-child]:text-left
          "
      >
        <FitBreakdown stats={fitStats} />
      </div>
    </div>
  );
}