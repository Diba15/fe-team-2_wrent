import ReviewNavbar from "@/components/review-page/reviewNavbar";
import ReviewSummary from "@/components/review-page/reviewSummary";
import FilterButton from "@/components/review-page/filterButton";
import ReviewList from "@/components/review-page/reviewList";
import { dummyReviews } from "@/data/dummyReviews";

export default function ReviewsPage() {
  return (
    <main className="flex h-dvh flex-col overflow-hidden">
      <div className="shrink-0">

        {/* Review Navbar */}
        <ReviewNavbar reviews={dummyReviews}/>

        {/* Review Summary (Rating Avg + Fit Scale) */}
        <ReviewSummary reviews={dummyReviews} />

        {/* Filter Button */}
        <FilterButton />
      </div>
      
      {/* Comment List */}
      <ReviewList />
    </main>
  );
}
