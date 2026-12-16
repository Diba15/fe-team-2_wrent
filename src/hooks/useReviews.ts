"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getReviews } from "@/utils/reviewHelper";

export function useReviews(productId: number) {
    return useInfiniteQuery({
        queryKey: ["reviews", productId],
        queryFn: ({pageParam}) => getReviews(productId, pageParam, 4),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => lastPage.nextPage,
        gcTime: 0,
    });
}