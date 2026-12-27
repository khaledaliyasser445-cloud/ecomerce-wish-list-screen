import {parseApiError} from "@/core/ErrorHandler.ts";
import {
    addToWishlistApi,
    getWishlistApi,
    removeFromWishlistApi,
} from "@/features/wishlist/data/api/WishlistApis.ts";
import {
    WishlistGetResponse,
    WishlistMutationResponse,
} from "@/features/wishlist/domain/models/WishlistModels.ts";
import {WishlistRepository} from "@/features/wishlist/domain/repository/WishlistRepository.ts";

export class WishlistRepositoryImpl implements WishlistRepository {
    async getWishlist(): Promise<WishlistGetResponse> {
        try {
            return await getWishlistApi();
        } catch (error) {
            throw new Error(parseApiError(error, "Failed to load wishlist."));
        }
    }

    async addToWishlist(productId: string): Promise<WishlistMutationResponse> {
        try {
            return await addToWishlistApi(productId);
        } catch (error) {
            throw new Error(parseApiError(error, "Failed to add product to wishlist."));
        }
    }

    async removeFromWishlist(productId: string): Promise<WishlistMutationResponse> {
        try {
            return await removeFromWishlistApi(productId);
        } catch (error) {
            throw new Error(parseApiError(error, "Failed to remove product from wishlist."));
        }
    }
}

export const wishlistRepository: WishlistRepository = new WishlistRepositoryImpl();
