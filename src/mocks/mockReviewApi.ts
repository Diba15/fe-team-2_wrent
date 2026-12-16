import type {
    CreateReviewPayload,
    CreateReviewResponse,
    ProductReview,
} from "@/types/review";

import {
    mockProducts,
    mockReviews,
    getRatingSummary,
} from "./mockDatabase";

export async function mockCreateReview(
    productId: number,
    payload: CreateReviewPayload
): Promise<CreateReviewResponse> {
    // SIMULATE NETWORK DELAY
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // VALIDATE PRODUCT
    const product = mockProducts.find(
        (product) => product.id === productId
    );

    if (!product) {
        throw new Error("Product not found");
    }

    // VALIDATE RATING
    const { rating, comment } = payload;

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        throw new Error("Rating must be an integer between 1 and 5");
    }

    // VALIDATE COMMENT
    if (comment !== undefined && comment !== null) {
        if (typeof comment !== "string") {
            throw new Error("Comment must be a string");
        }

        if (comment.length > 2000) {
            throw new Error("Comment must not exceed 2000 characters");
        }
    }

    // GENERATE REVIEW ID
    const nextId =
        Math.max(0, ...mockReviews.map((review) => review.id)) + 1;

    // CREATE NEW REVIEW
    const newReview: ProductReview = {
        id: nextId,
        productId,
        rating,
        comment: comment?.trim() ?? null,
        createdAt: new Date().toISOString(),
    };

    // SAVE REVIEW
    mockReviews.push(newReview);

    // GET UPDATED RATING SUMMARY
    const updatedSummary = getRatingSummary(productId);

    // RETURN RESPONSE
    return {
        success: true,
        message: "Review berhasil ditambahkan!",
        data: {
            review: newReview,
            updatedSummary,
        },
    };
}