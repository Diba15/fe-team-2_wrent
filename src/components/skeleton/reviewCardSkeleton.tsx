import Skeleton from "./skeleton";
import StarRatingSkeleton from "./starRatingSkeleton";

export default function ReviewCardSkeleton() {
    return (
        <div className="py-4 first:pt-0 last:pb-0">
            {/* REVIEW HEADER */}
            <div className="flex items-start gap-3">

                {/* AVATAR */}
                <Skeleton className="h-9 w-9 shrink-0 rounded-full" />

                {/* RATING AND BODY MEASUREMENTS */}
                <div className="flex-1 space-y-2">
                    <StarRatingSkeleton size={16} />

                    <Skeleton className="h-3 w-36" />
                </div>

                {/* LIKE BUTTON */}
                <Skeleton className="h-5 w-10" />
            </div>

            {/* COMMENT */}
            <div className="mt-3 space-y-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
            </div>
        </div>
    );
}