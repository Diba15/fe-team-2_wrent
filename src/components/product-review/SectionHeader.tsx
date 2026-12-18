import Skeleton from "../skeleton/skeleton";

interface SectionHeaderProps {
  id?: string;
  title: string;
  count?: number;
  actionLabel?: string;
  onActionClick?: () => void;

  // LOADING AND ERROR STATES
  isCountLoading?: boolean;
  isCountError?: boolean;
}

export function SectionHeader({
  id,
  title,
  count,
  actionLabel,
  onActionClick,
  isCountLoading = false,
  isCountError = false,
}: SectionHeaderProps) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <h2 id={id} className="m-0 flex items-center gap-1 text-base font-bold uppercase">
        {title}

        {/* Review Count */}
        {isCountLoading ? (
          <Skeleton className="h-4 w-8" />
        ) : isCountError ? (
          <span>(-)</span>
        ) : (
          count !== undefined && <span>({count})</span>
        )}
      </h2>

      {actionLabel && (
        <button
          type="button"
          onClick={onActionClick}
          className="min-h-11 cursor-pointer py-2 text-sm font-bold text-[#2e6b4a] underline"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
