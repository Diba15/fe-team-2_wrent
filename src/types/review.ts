export interface RatingSummary {
    ratingAvg: number | null;
    reviewCount: number;
}

export interface ProductReview {
    id: number;
    productId: number;
    rating: number;
    comment: string | null;
    createdAt: string;
}

export interface CreateReviewPayload {
    rating: number;
    comment?: string | null;
}

export interface CreateReviewResult {
    review: ProductReview;
    updatedSummary: RatingSummary;
}

export interface CreateReviewResponse {
    success: boolean;
    message: string;
    data: CreateReviewResult;
}

export interface TopReviewsResponse {
  success: boolean;
  message: string;
  data: ProductReview[];
}