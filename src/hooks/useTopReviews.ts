"use client";

import { useQuery } from "@tanstack/react-query";
import { getTopReviews } from "@/api/review/reviewApi";

export function useTopReviews(productId: number) {
  return useQuery({
    queryKey: ["top-reviews", productId],
    queryFn: () => getTopReviews(productId),
    enabled: Number.isInteger(productId) && productId > 0,
  });
}