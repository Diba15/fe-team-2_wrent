"use client";

import ReviewNavbar from "@/components/review-page/reviewNavbar";
import ReviewSummary from "@/components/review-page/reviewSummary";
import FilterButton from "@/components/review-page/filterButton";
import ReviewList from "@/components/review-page/reviewList";
import { dummyReviews } from "@/data/dummyReviews";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useParams } from "next/navigation";

export default function ReviewsPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);

  const {
    data,
    isPending: isSummaryPending,
    isError: isSummaryError,
  } = useProductDetail(productId);

  return (
    <main className="flex h-dvh flex-col overflow-hidden">
      <div className="shrink-0">
        {/* REVIEW NAVBAR */}
        <ReviewNavbar
          totalReviews={data?.reviewCount}
          isLoading={isSummaryPending}
          isError={isSummaryError && !data}
        />

        {/* REVIEW SUMMARY */}
        <ReviewSummary
          reviews={dummyReviews}
          ratingAvg={data?.ratingAvg ?? 0}
          isLoading={isSummaryPending}
          isError={isSummaryError && !data}
        />

        {/* FILTER BUTTON */}
        <FilterButton />
      </div>

      {/* COMMENT LIST */}
      <ReviewList />
    </main>
  );
}