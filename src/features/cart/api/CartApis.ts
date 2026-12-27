import {CartResponse} from "@/features/cart/model/CartResponse.ts";
import {apiClient} from "@/core/ApiClient.ts";
import {ShippingAddress} from "@/features/cart/model/ShippingAddress.ts";

export async function getCart(): Promise<CartResponse> {
    let response = await apiClient.get<CartResponse>("v2/cart")
    return response.data
}

export async function addToCart(productId: string): Promise<CartResponse> {
    // await apiClient.post("cart", {productId})
    // //todo: request BE change to update add to cart response to match rest of cart apis
    // return getCart()
    let response =await apiClient.post<CartResponse>("v2/cart", {productId})
    return response.data
}

export async function removeFromCart(productId: string): Promise<CartResponse> {
    let response = await apiClient.delete<CartResponse>(`v2/cart/${productId}`)
    return response.data
}

export async function updateProductInCart(productId: string, count: string): Promise<CartResponse> {
    let response = await apiClient.put<CartResponse>(`v2/cart/${productId}`, {count})
    return response.data
}

export async function placeOrder(cartId: string, shippingAddress: ShippingAddress): Promise<void> {
    await apiClient.post(`v2/orders/${cartId}`, {shippingAddress})
}
