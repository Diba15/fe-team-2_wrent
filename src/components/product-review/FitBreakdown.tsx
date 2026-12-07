import React from "react";
import type { FitStat } from "./types";

interface ProgressBarProps {
  label: string;
  percent: number;
}

export function ProgressBar({ label, percent }: ProgressBarProps) {
  return (
    <div className="grid grid-cols-[88px_1fr_40px] items-center gap-2 text-[13px]">
      <span>{label}</span>
      <div
        className="h-2 overflow-hidden bg-[#dcdcdc]"
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-[#2e6b4a] transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="text-right">{percent}%</span>
    </div>
  );
}

interface FitBreakdownProps {
  stats: FitStat[];
}

export function FitBreakdown({ stats }: FitBreakdownProps) {
  const total = stats.reduce((sum, s) => sum + s.count, 0);
  return (
    <div className="flex flex-col gap-2.5">
      {stats.map((s) => (
        <ProgressBar
          key={s.key}
          label={s.label}
          percent={total === 0 ? 0 : Math.round((s.count / total) * 100)}
        />
      ))}
    </div>
  );
}