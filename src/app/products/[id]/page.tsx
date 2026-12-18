"use client";

import ProductDetailSection from "@/components/product-detail/productDetailSection";
import { ReviewsSection } from "@/components/product-review/ReviewSection";
import BottomNavbar from "@/components/product-preview/bottomNavbar";
import PreviewSection from "@/components/product-preview/previewSection";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useParams } from "next/navigation";
import { useTopReviews } from "@/hooks/useTopReviews";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);

  const {
    data,
    isPending: isProductPending,
    isError: isProductError,
  } = useProductDetail(productId);

  const {
    data: topReviews,
    isPending: isTopReviewsPending,
    isError: isTopReviewsError,
  } = useTopReviews(productId);

  return (
    <main className="min-h-screen bg-white pb-28">
      {/* TODO 1 (Calvin): Implement Product Preview include image product, name, and rating (wait for kiki clear the component). */}
      <PreviewSection
        imageSrc="/products/contoh-foto-catalog.jpg"
        productName={data?.name ?? ""}
        rating={data?.ratingAvg ?? 0}
        reviewCount={data?.reviewCount ?? 0}
        isLoading={isProductPending}
        isError={isProductError && !data}
      />

      {/* TODO 2 (Calvin): Implement Fixed Bottom Nav for product price and rent button. */}
      <BottomNavbar priceText="300.000/4 Day" />

      {/* TODO 3 (Robby): Implement Product Detail Section include Designers card, Fabric, Fit, and Size Guide. */}
      <ProductDetailSection />

      {/* TODO 4 (Kiki): Review Section include stars components, Review categories with percentage, and review card(stars, measure size, height, helpful button, and date post). */}
      <ReviewsSection
        reviews={topReviews ?? []}
        ratingAvg={data?.ratingAvg ?? 0}
        reviewCount={data?.reviewCount ?? 0}
        previewCount={3}
        isSummaryLoading={isProductPending}
        isReviewsLoading={isTopReviewsPending}
        isSummaryError={isProductError && !data}
        isReviewsError={isTopReviewsError && !topReviews}
      />
    </main>
  );
}
