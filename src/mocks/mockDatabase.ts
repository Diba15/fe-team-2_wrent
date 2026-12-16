import type { ProductDetail } from "@/types/product";
import type { ProductReview } from "@/types/review";
import { dummyReviews } from "@/data/dummyReviews";

// MOCK PRODUCTS
export const mockProducts: Omit<
    ProductDetail,
    "ratingAvg" | "reviewCount" | "topReview"
>[] = [
    {
        id: 1,
        name: "Sample Product",
        description: "Sample product for API integration testing",
        rentalPricePerDay: 150000,
        createdAt: "2026-12-01T08:00:00.000Z",
    },
];

// MOCK REVIEWS
export const mockReviews: ProductReview[] = dummyReviews.map(
    (review, index) => ({
        id: index + 1,
        productId: 1,
        rating: review.rating,
        comment: review.text,
        createdAt: review.createdAt ?? "2026-12-01T08:00:00.000Z",
    })
);

// GET RATING SUMMARY
export function getRatingSummary(productId: number) {
    const reviews = mockReviews.filter(
        (review) => review.productId === productId
    );

    const reviewCount = reviews.length;

    const ratingAvg =
        reviewCount === 0
            ? null
            : Math.round(
                  (reviews.reduce(
                      (total, review) => total + review.rating,
                      0
                  ) /
                      reviewCount) *
                      10
              ) / 10;

    return {
        ratingAvg,
        reviewCount,
    };
}