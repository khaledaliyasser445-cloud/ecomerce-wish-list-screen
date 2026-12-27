import {apiClient} from "@/core/ApiClient.ts";
import {
    WishlistGetResponse,
    WishlistMutationResponse,
} from "@/features/wishlist/domain/models/WishlistModels.ts";

export async function getWishlistApi(): Promise<WishlistGetResponse> {
    const response = await apiClient.get<WishlistGetResponse>("v1/wishlist");
    return response.data;
}

export async function addToWishlistApi(productId: string): Promise<WishlistMutationResponse> {
    const response = await apiClient.post<WishlistMutationResponse>("v1/wishlist", {productId});
    return response.data;
}

export async function removeFromWishlistApi(productId: string): Promise<WishlistMutationResponse> {
    const response = await apiClient.delete<WishlistMutationResponse>(`v1/wishlist/${productId}`);
    return response.data;
}
