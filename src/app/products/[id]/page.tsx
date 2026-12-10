import ProductDetailSection from "@/components/product-detail/productDetailSection";
import { dummyReviews } from "@/data/dummyReviews";
import { ReviewsSection } from "@/components/product-review/ReviewSection";

export default function ProductDetailPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* TODO 1 (Calvin): Implement Product Preview include image product, name, and rating (wait for kiki clear the component). */}

      {/* TODO 2 (Calvin): Implement Fixed Bottom Nav for product price and rent button. */}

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
