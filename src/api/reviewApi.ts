import type {
    CreateReviewPayload,
    CreateReviewResponse,
    CreateReviewResult,
} from "@/types/review";

import { mockCreateReview } from "@/mocks/mockReviewApi";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const USE_MOCK_API =
    process.env.NEXT_PUBLIC_USE_MOCK_API === "true";

export async function createReview(
    productId: number,
    payload: CreateReviewPayload
): Promise<CreateReviewResult> {
    
    // MOCK API
    if (USE_MOCK_API) {
        const result = await mockCreateReview(productId, payload);

        return result.data;
    }

    // REAL API
    const response = await fetch(
        `${BASE_URL}/api/products/${productId}/reviews`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to create review");
    }

    const result: CreateReviewResponse = await response.json();

    return result.data;
}