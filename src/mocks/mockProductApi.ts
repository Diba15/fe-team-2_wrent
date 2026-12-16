import type { ProductDetailResponse } from "@/types/product";
import {
    mockProducts,
    mockReviews,
    getRatingSummary,
} from "./mockDatabase";

export async function mockGetProductDetail(
    productId: number
): Promise<ProductDetailResponse> {
    // SIMULATE NETWORK DELAY
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // FIND PRODUCT
    const product = mockProducts.find(
        (product) => product.id === productId
    );

    if (!product) {
        throw new Error("Product not found");
    }

    // GET RATING SUMMARY
    const { ratingAvg, reviewCount } = getRatingSummary(productId);

    // GET FIVE-STAR REVIEWS
    const fiveStarReviews = mockReviews.filter(
        (review) =>
            review.productId === productId && review.rating === 5
    );

    // SELECT RANDOM TOP REVIEW
    const randomIndex =
        fiveStarReviews.length > 0
            ? Math.floor(Math.random() * fiveStarReviews.length)
            : -1;

    const topReview =
        randomIndex >= 0 ? fiveStarReviews[randomIndex] : null;

    // RETURN RESPONSE
    return {
        success: true,
        message: "Product detail retrieved successfully",
        data: {
            ...product,
            ratingAvg,
            reviewCount,
            topReview,
        },
    };
}