"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";
import { StarRating } from "../product-review/StarRating";

export default function AddReview() {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  function handleOpenModal() {
    setRating(0);
    setComment("");
    setIsOpen(true);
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
              className="absolute top-4 right-4 cursor-pointer"
            >
              <X size={20} />
            </button>

            <h2 id="review-title" className="text-xl font-bold text-center">
              Add Review
            </h2>

            {/* Review Form Content */}
            <form className="mt-6 flex flex-col gap-5">
              {/* Star Rating */}
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium">Your Rating</p>

                <StarRating
                  rating={rating}
                  size={24}
                  onChangeRating={setRating}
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
                  className="w-full resize-none rounded-md border 
                 border-[#999999]/50 p-3 text-sm 
                 outline-none focus:border-[#C9A844] 
                 transition-colors duration-200"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={rating === 0 || !comment.trim()}
                className="w-full rounded-md bg-[#C9A844] py-3 
               text-sm font-semibold text-white 
               hover:bg-[#D4B969] cursor-pointer
               disabled:opacity-50 disabled:cursor-not-allowed
               transition-colors duration-200"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
