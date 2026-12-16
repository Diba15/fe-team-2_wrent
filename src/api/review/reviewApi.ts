import type {
    CreateReviewPayload,
    CreateReviewResponse,
    CreateReviewResult,
} from "@/types/review";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function createReview(
    productId: number,
    payload: CreateReviewPayload
): Promise<CreateReviewResult> {
    
    // REAL API
    const response = await fetch(
        `${BASE_URL}/products/${productId}/reviews`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );

    const result: CreateReviewResponse = await response.json();

    // Temporary debugging
    console.log("Request URL:", response.url);
    console.log("Request Payload:", payload);
    console.log("Response Status:", response.status);
    console.log("Response Body:", result);

    if (!response.ok) {
        throw new Error("Failed to create review");
    }

    return result.data;
}