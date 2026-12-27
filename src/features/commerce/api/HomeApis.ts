import {CategoriesResponse, Category} from "@/features/commerce/models/categories_response/CategoriesResponse.ts";
import {Product, ProductsResponse} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {apiClient} from "@/core/ApiClient.ts";


export async function getCategories(): Promise<Category[]> {
    const response = await apiClient.get<CategoriesResponse>("v1/categories")
    return response.data.data;
}

export async function getProducts(): Promise<Product[]> {
    const response = await apiClient.get<ProductsResponse>("v1/products")
    return response.data.data;
}