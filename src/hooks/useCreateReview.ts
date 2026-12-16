"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createReview } from "@/api/review/reviewApi";
import type { CreateReviewPayload } from "@/types/review";

export function useCreateReview(productId: number) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateReviewPayload) =>
            createReview(productId, payload),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["product-detail", productId],
            });
        },
    });
}