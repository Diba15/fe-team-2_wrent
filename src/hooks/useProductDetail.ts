"use client";

import { useQuery } from "@tanstack/react-query"
import { getProductDetail } from "@/api/product/productApi";

export function useProductDetail (productId: number) {
    return useQuery ({
        queryKey: ["product-detail", productId],
        queryFn: () => getProductDetail(productId),
        refetchInterval: 5000,
    });
}