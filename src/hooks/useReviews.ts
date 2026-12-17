"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
// import { getReviews } from "@/utils/reviewHelper";
import { getReviewsByProductId } from "@/api/review/reviewApi";

const REVIEWS_LIMIT = 5;

export function useReviews(productId: number) {
    return useInfiniteQuery({
        // productId in the key: a new product starts a fresh list and cursor
        queryKey: ["reviews", productId],
        // queryFn: ({pageParam}) => getReviews(productId, pageParam, 4),
        // initialPageParam: 1,
        // getNextPageParam: (lastPage) => lastPage.nextPage,
        queryFn: async ({ pageParam }) => {
            await new Promise((resolve) => setTimeout(resolve, 2000));

            return getReviewsByProductId(
                productId, 
                pageParam, 
                REVIEWS_LIMIT
            );
        },
        initialPageParam: null as number | null,
        // null stops pagination (hasNextPage becomes false)
        getNextPageParam: (lastPage) =>
            lastPage.pagination.hasMore ? lastPage.pagination.nextCursor : null,
        enabled: Number.isInteger(productId) && productId > 0,
        gcTime: 0,
    });
}