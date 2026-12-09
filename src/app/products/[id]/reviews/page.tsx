import ReviewNavbar from "@/components/reviewPage/reviewNavbar";
import { StarRating } from "@/components/product-review/StarRating";
import { FitBreakdown } from "@/components/product-review/FitBreakdown";
import FilterButton from "@/components/reviewPage/filterButton";
import AddReview from "@/components/reviewPage/addReview";

export default function ReviewsPage() {
  return (
    <main>
      <ReviewNavbar />

      {/* Rating Stats */}
      <div className="border-b-2 border-[#999999]/40 pb-2">
        {/* Avg Review */}
        <div className="px-6 pt-4 pb-2 flex justify-between">
          <div className="flex items-center gap-4">
            <p className="text-2xl font-bold">3.8</p>
            <StarRating rating={3.8} size={20} />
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
            stats={[
              { key: "small", label: "Small", count: 2 },
              { key: "true_to_size", label: "True to Size", count: 85 },
              { key: "large", label: "Large", count: 13 },
            ]}
          />
        </div>

        {/* Filter */}
        <FilterButton />
      </div>
    </main>
  );
}
