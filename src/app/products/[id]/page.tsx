import ProductDetailSection from "@/components/product-detail/productDetailSection";
import { dummyReviews } from "@/data/dummyReviews";
import { ReviewsSection } from "@/components/product-review/ReviewSection";
import BottomNavbar from "@/components/product-preview/bottomNavbar";
import PreviewSection from "@/components/product-preview/previewSection";

export default function ProductDetailPage() {
  const averageRating =
  dummyReviews.length === 0
    ? 0
    : dummyReviews.reduce((sum, review) => sum + review.rating, 0) /
      dummyReviews.length;
  return (
    <main className="min-h-screen bg-white pb-28">
      {/* TODO 1 (Calvin): Implement Product Preview include image product, name, and rating (wait for kiki clear the component). */}
      <PreviewSection
      imageSrc="/products/contoh-foto-catalog.jpg"
      productName="Noora Embellished Black Abaya"
      rating={averageRating}
      reviewCount={dummyReviews.length}
      />

      {/* TODO 2 (Calvin): Implement Fixed Bottom Nav for product price and rent button. */}
      <BottomNavbar priceText="300.000/4 Day" />

      {/* TODO 3 (Robby): Implement Product Detail Section include Designers card, Fabric, Fit, and Size Guide. */}
      <ProductDetailSection />

      {/* TODO 4 (Kiki): Review Section include stars components, Review categories with percentage, and review card(stars, measure size, height, helpful button, and date post). */}
      <ReviewsSection
        reviews={dummyReviews}
        totalReviews={dummyReviews.length}
        previewCount={3}
      />
      
    </main>
  );
}
