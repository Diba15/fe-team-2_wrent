import { Star } from "lucide-react";

interface StarRatingSkeletonProps {
  size?: number;
}

export default function StarRatingSkeleton({
  size = 16,
}: StarRatingSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className="flex animate-pulse items-center gap-1 motion-reduce:animate-none"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} size={size} fill="#e2e2e2" stroke="#e2e2e2" />
      ))}
    </div>
  );
}
