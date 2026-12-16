import type { ProductReview, RatingSummary } from "./review";

export interface ProductDetail extends RatingSummary {
    id: number;
    name: string;
    description: string | null;
    rentalPricePerDay: number;
    topReview: ProductReview | null;
    createdAt: string;
}

export interface ProductDetailResponse {
    success: boolean;
    message: string;
    data: ProductDetail;
}