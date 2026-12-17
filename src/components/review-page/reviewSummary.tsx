import { StarRating } from "@/components/product-review/StarRating";
import { FitBreakdown } from "@/components/product-review/FitBreakdown";
import AddReview from "@/components/review-page/addReview";
import type { FitStat, Review } from "@/components/product-review/type";

interface ReviewSummaryProps {
  // Fit Scale source: masih pake dummy data
  reviews: Review[];
  ratingAvg: number | null;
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
  ratingAvg
}: ReviewSummaryProps) {
  const fitStats = buildFitStats(reviews);
  const rating = ratingAvg ?? 0;

  return (
    <div>
      {/* Avg Review */}
      <div className="px-6 pt-4 pb-2 flex justify-between">
        <div className="flex items-center gap-4">
          <p className="text-2xl font-bold">
            {/* {ratingAvg.toFixed(1)} */}
            {rating.toFixed(1)}
          </p>
          {/* <StarRating rating={ratingAvg} size={20} /> */}
          <StarRating rating={rating} size={20} />
        </div>

        <AddReview />
      </div>

      {/* Fit Scale */}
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
        <FitBreakdown
          stats={fitStats}
        />
      </div>
    </div>
  );
}
