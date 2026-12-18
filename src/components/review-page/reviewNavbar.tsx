import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useParams } from "next/navigation";
import Skeleton from "../skeleton/skeleton";

interface ReviewNavbarProps {
  totalReviews?: number;

  // LOADING AND ERROR STATES
  isLoading: boolean;
  isError: boolean;
}

export default function ReviewNavbar({
  totalReviews,
  isLoading,
  isError,
}: ReviewNavbarProps) {
  const { id } = useParams<{ id: string }>();

  return (
    <nav className="relative py-6 shadow-[0_3px_10px_rgba(0,0,0,0.2)]">
      <Link
        href={`/products/${id}`}
        className="absolute left-5"
        aria-label="Back to Product Detail Page"
      >
        <ChevronLeft size={24} />
      </Link>

      <h1 className="flex min-h-6 items-center justify-center gap-1 text-center font-bold">
        REVIEWS

        {isLoading ? (
          <Skeleton className="h-4 w-8 shrink-0" />
        ) : isError ? (
          <span>(—)</span>
        ) : (
          totalReviews !== undefined && (
            <span>({totalReviews})</span>
          )
        )}
      </h1>
    </nav>
  );
}