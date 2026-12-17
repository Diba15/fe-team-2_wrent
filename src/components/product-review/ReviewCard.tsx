"use client";

import { useState } from "react";
import Image from "next/image";
import { StarRating } from "./StarRating";
import type { Review } from "./type";
import type { ProductReview } from "@/types/review";
import { dummyReviews } from "@/data/dummyReviews";

const TEXT_LIMIT = 160;

function Avatar({ name, url }: { name: string; url?: string }) {
  if (url) {
    return (
      <Image className="h-9 w-9 shrink-0 rounded-full object-cover" src={url} alt={name} />
    );
  }
  return (
    <div
      role="img"
      aria-label={name}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e2e2e2] font-bold"
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

function ThumbIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 10v11H3V10h4zm0 0l4-8a2.5 2.5 0 0 1 2.5 2.5V9h5.6a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.8 21H7" />
    </svg>
  );
}

interface ReviewCardProps {
  review: Review | ProductReview;
  onToggleLike?: (id: string, liked: boolean) => void;
}

export function ReviewCard({ review, onToggleLike }: ReviewCardProps) {
  const isDummyReview = "authorName" in review;

  const fallbackReview = dummyReviews.find(
    (item) => Number(item.productId) === Number(review.productId),
  );
  const reviewerInfo = isDummyReview ? review : fallbackReview;
  const authorName = reviewerInfo?.authorName ?? "Anonymous";
  const avatarUrl = reviewerInfo?.avatarUrl;
  const body = reviewerInfo?.body;
  const reviewText = isDummyReview ? review.text : (review.comment ?? "");
  const initialLikes = reviewerInfo?.likes ?? 0;
  const initiallyLiked = reviewerInfo?.likedByMe ?? false;

  const [liked, setLiked] = useState(
    isDummyReview ? (review.likedByMe ?? false) : false,
  );
  const [expanded, setExpanded] = useState(false);

  const likeCount =
    initialLikes +
    (liked && !initiallyLiked ? 1 : 0) -
    (!liked && initiallyLiked ? 1 : 0);
  const isLong = reviewText.length > TEXT_LIMIT;

  const shownText =
    expanded || !isLong
      ? reviewText
      : `${reviewText.slice(0, TEXT_LIMIT).trimEnd()}…`;

  const handleLike = () => {
    const next = !liked;
    setLiked(next);

    if (isDummyReview) {
      onToggleLike?.(String(review.id), next);
    }
  };

  return (
    <article className="py-4 first:pt-0 last:pb-0">
      <header className="flex items-start gap-3">
        <Avatar name={authorName} url={avatarUrl} />
        <div className="flex-1">
          <StarRating rating={review.rating} size={16} />
          {body && (
            <p className="mt-1 text-[11px] tracking-wide text-[#6b6b6b]">
              {body.heightCm} CM · {body.weightKg} KG
              {body.measurementsCm &&
                 `· ${body.measurementsCm.join(" / ")} CM`}
            </p>
          )}
        </div>
        {/* LIKE BUTTON */}
        {reviewerInfo && (
          <button
            type="button"
            aria-pressed={liked}
            aria-label={liked ? "Batal suka ulasan ini" : "Suka ulasan ini"}
            onClick={handleLike}
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center gap-1 text-[13px] ${
              liked ? "text-[#2e6b4a]" : "text-[#1a1a1a]"
            }`}
          >
            <ThumbIcon filled={liked} />
            <span>({likeCount})</span>
          </button>
        )}
      </header>

      <p className="mt-3 text-sm leading-normal">{shownText}</p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="block ml-auto cursor-pointer py-2 text-[13px] font-semibold text-[#2e6b4a]"
        >
          {expanded ? "Show Less" : "Read More"}
        </button>
      )}
    </article>
  );
}