import type {
    CreateReviewPayload,
    CreateReviewResponse,
    CreateReviewResult,
    ProductReview,
    ProductReviewsPage,
    ProductReviewsResponse,
    TopReviewsResponse,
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

export async function getTopReviews(
  productId: number,
): Promise<ProductReview[]> {
  const response = await fetch(
    `${BASE_URL}/products/${productId}/top-reviews`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch top reviews");
  }

  const result: TopReviewsResponse = await response.json();

  return result.data;
}

export async function getReviewsByProductId(
  productId: number,
  cursor: number | null,
  limit: number,
): Promise<ProductReviewsPage> {
  const params = new URLSearchParams({ limit: String(limit) });

 
  if (cursor !== null) {
    params.set("cursor", String(cursor));
  }

  const response = await fetch(
    `${BASE_URL}/products/${productId}/reviews?${params}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch reviews");
  }

  const result: ProductReviewsResponse = await response.json();

  return {
    reviews: (result.data ?? []).map((review) => ({ ...review, productId })),
    pagination: result.pagination ?? { nextCursor: null, hasMore: false },
  };
}