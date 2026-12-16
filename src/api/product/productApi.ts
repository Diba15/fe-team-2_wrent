import type { ProductDetail, ProductDetailResponse } from "@/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function getProductDetail(
  productId: number,
): Promise<ProductDetail> {
  // REAL API
  const response = await fetch(`${BASE_URL}/products/${productId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product detail");
  }

  const result: ProductDetailResponse = await response.json();

  return result.data;
}
