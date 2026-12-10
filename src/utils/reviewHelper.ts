import { dummyReviews } from "@/data/dummyReviews";

export async function getReviews(
    page: number,
    limit: number = 4,
) {
    // Simulate API Response Delay
    await new Promise((resolve) => setTimeout (resolve, 1000));

    const start = (page - 1) * limit;
    const end = start + limit;

    const reviews = dummyReviews.slice(start, end);

    return {
        reviews,
        currentPage: page,
        totalReviews: dummyReviews.length,
        nextPage: end < dummyReviews.length ? page + 1 :undefined,
    };
}