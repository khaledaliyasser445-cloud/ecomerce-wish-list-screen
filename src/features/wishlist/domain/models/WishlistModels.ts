import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";

export interface WishlistGetResponse {
    status: string;
    count: number;
    data: Product[];
}

export interface WishlistMutationResponse {
    status: string;
    message: string;
    data: string[];
}
