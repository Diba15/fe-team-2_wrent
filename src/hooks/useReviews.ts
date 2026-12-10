"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getReviews } from "@/services/reviewService";

export function useReviews() {
    return useInfiniteQuery({
        queryKey: ["reviews"],
        queryFn: ({pageParam}) => getReviews(pageParam, 4),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => lastPage.nextPage,
        gcTime: 0,
    });
}