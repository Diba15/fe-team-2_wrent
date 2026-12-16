export type FitOption = "small" | "true_to_size" | "large";

export interface FitStat {
  key: FitOption;
  label: string;
  count: number;
}

export interface ReviewerBody {
  heightCm: number;
  weightKg: number;
  /** Bust / waist / hip in cm, e.g. [88, 78, 110] */
  measurementsCm?: [number, number, number];
}

export interface Review {
  id: string;
  productId: string;
  authorName: string;
  avatarUrl?: string;
  rating: number; 
  fit: FitOption;
  body: ReviewerBody;
  text: string;
  likes: number;
  likedByMe?: boolean;
  createdAt?: string; 
}
