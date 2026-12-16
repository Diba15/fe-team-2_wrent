"use client";

import { Plus, X } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import { StarRating } from "../product-review/StarRating";
import { useParams } from "next/navigation";
import { useCreateReview } from "@/hooks/useCreateReview";

export default function AddReview() {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const { mutate, isPending, isError, error, reset } =
    useCreateReview(productId);

  function handleOpenModal() {
    reset();
    setRating(0);
    setComment("");
    setIsOpen(true);
  }

  function handleSubmitReview(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (rating === 0 || !comment.trim() || isPending) {
      return;
    }

    mutate(
      {
        rating,
        comment: comment.trim(),
      },
      {
        onSuccess: () => {
          setIsOpen(false);
          setRating(0);
          setComment("");
        },
      },
    );
  }

  return (
    <>
      {/* Add Review Button */}
      <button
        type="button"
        className="bg-[#C9A844] flex items-center gap-2 p-2 text-xs rounded-sm text-white font-medium"
        onClick={handleOpenModal}
      >
        <Plus size={16} className="bg-[#DFC98F] text-white p-1 rounded-full" />
        Add Review
      </button>

      {/* Add Review Pop UpModal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center
                        justify-center bg-black/50 p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-title"
            className="relative min-h-40 w-full max-w-md rounded-lg bg-white p-6"
          >
            <button
              type="button"
              aria-label="Close review modal"
              onClick={() => setIsOpen(false)}
              disabled={isPending}
              className="absolute top-4 right-4 cursor-pointer"
            >
              <X size={20} />
            </button>

            <h2 id="review-title" className="text-xl font-bold text-center">
              Add Review
            </h2>

            {/* Review Form Content */}
            <form
              className="mt-6 flex flex-col gap-5"
              onSubmit={handleSubmitReview}
            >
              {/* Star Rating */}
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium">Your Rating</p>

                <StarRating
                  rating={rating}
                  size={24}
                  onChangeRating={isPending ? undefined : setRating}
                />
              </div>

              {/* Comment */}
              <div className="flex flex-col gap-2">
                <label htmlFor="comment" className="text-sm font-medium">
                  Your Comment
                </label>

                <textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience with this product..."
                  rows={5}
                  disabled={isPending}
                  className="w-full resize-none rounded-md border 
                 border-neutral-300 p-3 text-sm 
                 outline-none focus:border-[#C9A844] 
                 transition-colors duration-200"
                />
              </div>

              {/* Error Message */}
              {isError && (
                <p role="alert" className="text-sm text-red-500">
                  {error.message}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={rating === 0 || !comment.trim() || isPending}
                className="w-full rounded-md bg-[#C9A844] py-3 
               text-sm font-semibold text-white 
               hover:bg-[#D4B969] cursor-pointer
               disabled:opacity-50 disabled:cursor-not-allowed
               transition-colors duration-200"
              >
                {isPending ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
