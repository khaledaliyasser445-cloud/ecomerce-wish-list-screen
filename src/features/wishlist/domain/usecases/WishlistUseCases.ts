import {wishlistRepository} from "@/features/wishlist/data/repository/WishlistRepositoryImpl.ts";
import {
    WishlistGetResponse,
    WishlistMutationResponse,
} from "@/features/wishlist/domain/models/WishlistModels.ts";
import {WishlistRepository} from "@/features/wishlist/domain/repository/WishlistRepository.ts";

export class GetWishlistUseCase {
    constructor(private readonly repository: WishlistRepository = wishlistRepository) {}

    execute(): Promise<WishlistGetResponse> {
        return this.repository.getWishlist();
    }
}

export class AddToWishlistUseCase {
    constructor(private readonly repository: WishlistRepository = wishlistRepository) {}

    execute(productId: string): Promise<WishlistMutationResponse> {
        return this.repository.addToWishlist(productId);
    }
}

export class RemoveFromWishlistUseCase {
    constructor(private readonly repository: WishlistRepository = wishlistRepository) {}

    execute(productId: string): Promise<WishlistMutationResponse> {
        return this.repository.removeFromWishlist(productId);
    }
}

export const getWishlistUseCase = new GetWishlistUseCase();
export const addToWishlistUseCase = new AddToWishlistUseCase();
export const removeFromWishlistUseCase = new RemoveFromWishlistUseCase();
