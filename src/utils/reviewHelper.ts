import { dummyReviews } from "@/data/dummyReviews";

export async function getReviews(
  productId: number,
  page: number,
  limit: number = 4,
) {
  // Simulate API Response Delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const productReviews = productId === 1 ? dummyReviews : [];

  const start = (page - 1) * limit;
  const end = start + limit;

  const reviews = productReviews.slice(start, end);

  return {
    reviews,
    currentPage: page,
    totalReviews: productReviews.length,
    nextPage: end < productReviews.length ? page + 1 : undefined,
  };
}
