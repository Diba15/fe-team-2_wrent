import React from "react";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
}

function Star({ filled, size }: { filled: boolean; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={filled ? "fill-[#f5b301]" : "fill-[#d6d6e0]"}
    >
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
    </svg>
  );
}

export function StarRating({ rating, max = 5, size = 18 }: StarRatingProps) {
  const rounded = Math.round(rating);
  return (
    <div
      className="inline-flex gap-0.5"
      role="img"
      aria-label={`Rating ${rating.toFixed(1)} dari ${max}`}
    >
      {Array.from({ length: max }, (_, i) => (
        <Star key={i} filled={i < rounded} size={size} />
      ))}
    </div>
  );
}