import {
    WishlistGetResponse,
    WishlistMutationResponse,
} from "@/features/wishlist/domain/models/WishlistModels.ts";

export interface WishlistRepository {
    getWishlist(): Promise<WishlistGetResponse>;
    addToWishlist(productId: string): Promise<WishlistMutationResponse>;
    removeFromWishlist(productId: string): Promise<WishlistMutationResponse>;
}
