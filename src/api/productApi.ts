import type { 
    ProductDetail,
    ProductDetailResponse, 
} from "@/types/product";
import { mockGetProductDetail } from "@/mocks/mockProductApi";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK_API === "true";

export async function getProductDetail(
    productId: number
): Promise<ProductDetail> {

    // MOCK UP API
    if (USE_MOCK_API) {
        const result = await mockGetProductDetail(productId);

        return result.data;
    }

    // REAL API
    const response = await fetch( `${BASE_URL}/api/products/${productId}`)

    if (!response.ok) {
        throw new Error ("Failed to fetch product detail");
    }

    const result: ProductDetailResponse = await response.json();

    return result.data;
}