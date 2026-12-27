import {Category} from "../categories_response/CategoriesResponse.ts";
import {Metadata} from "../common/MetaData.ts";

export interface ProductsResponse {
    results: number
    metadata: Metadata
    data: Product[]
}

export interface Product {
    sold: number;
    images: string[];
    subcategory: Category[];
    ratingsQuantity: number;
    _id: string;
    title: string;
    slug: string;
    description: string;
    quantity: number;
    price: number;
    imageCover: string;
    category: Category;
    brand: Category;
    ratingsAverage: number;
    createdAt: string;
    updatedAt: string;
    id: string;
    priceAfterDiscount?: number;
    availableColors?: any[];
}
