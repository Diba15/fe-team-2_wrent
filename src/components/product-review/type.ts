export type FitOption = "small" | "true_to_size" | "large";

export interface FitStat {
  key: FitOption;
  label: string;
  count: number;
}