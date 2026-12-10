import React from "react";

interface SectionHeaderProps {
  id?: string;
  title: string;
  count?: number;
  actionLabel?: string;
  onActionClick?: () => void;
}

export function SectionHeader({
  id,
  title,
  count,
  actionLabel,
  onActionClick,
}: SectionHeaderProps) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <h2 id={id} className="m-0 text-base font-bold uppercase">
        {title}
        {count !== undefined && ` (${count})`}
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