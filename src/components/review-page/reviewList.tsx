"use client";

import { useEffect, useRef } from "react";
import { ReviewCard } from "@/components/product-review/ReviewCard";
import { useReviews } from "@/hooks/useReviews";
import { useParams } from "next/navigation";

export default function ReviewList() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
    isFetchNextPageError,
  } = useReviews(productId);

  const reviews = data?.pages.flatMap((page) => page.reviews) ?? [];

  useEffect(() => {
    const target = loadMoreRef.current;
    const container = scrollContainerRef.current;

    if (!target || !container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          hasNextPage &&
          !isFetchingNextPage &&
          !isFetchNextPageError
        ) {
          void fetchNextPage();
        }
      },
      {
        root: container,
        threshold: 1,
      },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    isPending,
  ]);

  if (isPending) {
    return (
      <p className="py-6 text-center text-sm text-gray-500">
        Loading reviews...
      </p>
    );
  }

  if (isError && !data) {
    return (
      <p className="py-6 text-center text-sm text-red-500">
        Failed to load reviews.
      </p>
    );
  }

  if (reviews.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-gray-500">
        No reviews yet. Be the first to write a review!
      </p>
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      className="min-h-0 flex-1 py-3 overflow-y-auto"
    >
      <section className="divide-y divide-[#e2e2e2] px-5">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </section>

      {/* Infinite Scrolling Target */}
      <div ref={loadMoreRef} className="h-2" />

      {isFetchingNextPage && (
        <p className="py-4 text-center text-sm text-gray-500">
          Loading more reviews...
        </p>
      )}

      {isFetchNextPageError && (
        <button
          onClick={() => fetchNextPage()}
          className="block mx-auto py-4 text-sm text-red-500"
        >
          Failed to load more. Try again.
        </button>
      )}

      {!hasNextPage && <p></p>}
    </div>
  );
}
