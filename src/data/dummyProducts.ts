import type { ProductDetail } from "@/types/product";

export const dummyProducts: ProductDetail[] = [
  {
    id: 1,
    name: "Black Kaftan with Embellishment",
    description: "Elegant black kaftan with gold embroidery.",
    rentalPricePerDay: 300000,
    ratingAvg: 4.3,
    reviewCount: 15,
    topReview: {
      id: 26,
      productId: 1,
      rating: 5,
      comment: "Jahitannya kuat dan kualitas bahannya premium.",
      createdAt: "2026-12-16T13:36:30.672Z",
    },
    createdAt: "2026-12-16T13:36:30.672Z",
  },
  {
    id: 2,
    name: "Ivory Silk Kebaya",
    description: "Modern silk kebaya for formal events.",
    rentalPricePerDay: 250000,
    ratingAvg: null,
    reviewCount: 0,
    topReview: null,
    createdAt: "2026-12-16T13:36:31.769Z",
  },
];
