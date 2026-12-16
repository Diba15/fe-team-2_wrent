import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { Review } from "@/components/product-review/type";
import { useParams } from "next/navigation";

interface ReviewNavbarProps {
  reviews: Review[];
  totalReviews?: number;
}

export default function ReviewNavbar({ 
  reviews,
  totalReviews, 
} : ReviewNavbarProps) {
  const { id } = useParams<{ id: string }>();
  const total = totalReviews ?? reviews.length;

  return (
    <nav className="relative py-6 shadow-[0_3px_10px_rgba(0,0,0,0.2)]">
      <Link
        href={`/products/${id}`}
        className="absolute left-5"
        aria-label="Back to Product Detail Page"
      >
        <ChevronLeft size={24} />
      </Link>

      <h1 className="text-center font-bold">REVIEWS ({total})</h1>
    </nav>
  );
}
