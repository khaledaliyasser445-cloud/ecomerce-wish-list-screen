import {AxiosError, AxiosHeaders} from "axios";
import {parseApiError} from "@/core/ErrorHandler.ts";
import {WishlistRepositoryImpl} from "@/features/wishlist/data/repository/WishlistRepositoryImpl.ts";
import * as WishlistApis from "@/features/wishlist/data/api/WishlistApis.ts";
import wishlistReducer, {
    addToWishlistThunk,
    clearWishlist,
    getWishlistThunk,
    removeFromWishlistThunk,
} from "@/features/wishlist/presentation/slice/WishlistSlice.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {configureStore} from "@reduxjs/toolkit";
import Toast from "react-native-toast-message";

jest.mock("react-native-toast-message", () => ({
    show: jest.fn(),
}));

jest.mock("@react-native-async-storage/async-storage", () => ({
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
}));

const mockProduct: Product = {
    sold: 10,
    images: ["https://example.com/img1.png"],
    subcategory: [],
    ratingsQuantity: 25,
    _id: "prod-1",
    id: "prod-1",
    title: "Test Jacket",
    slug: "test-jacket",
    description: "Warm jacket",
    quantity: 5,
    price: 500,
    priceAfterDiscount: 400,
    imageCover: "https://example.com/cover.png",
    category: {_id: "cat-1", name: "Men", slug: "men", image: "", createdAt: "2026-01-01", updatedAt: "2026-01-01"},
    brand: {_id: "brand-1", name: "Nike", slug: "nike", image: "", createdAt: "2026-01-01", updatedAt: "2026-01-01"},
    ratingsAverage: 4.5,
    createdAt: "2026-01-01",
    updatedAt: "2026-01-01",
};

describe("parseApiError", () => {
    it("extracts server message from AxiosError", () => {
        const error = new AxiosError(
            "Request failed",
            "ERR_BAD_REQUEST",
            undefined,
            undefined,
            {
                status: 400,
                statusText: "Bad Request",
                headers: {},
                config: {headers: new AxiosHeaders()},
                data: {message: "Invalid product ID"},
            },
        );

        expect(parseApiError(error)).toBe("Invalid product ID");
    });

    it("returns network error message when response is missing", () => {
        const error = new AxiosError("Network Error", "ERR_NETWORK");
        expect(parseApiError(error)).toBe("Network error. Please check your internet connection.");
    });
});

describe("WishlistRepositoryImpl", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it("maps API failure into readable Error", async () => {
        jest.spyOn(WishlistApis, "getWishlistApi").mockRejectedValue(
            new AxiosError("Unauthorized", "ERR_BAD_REQUEST", undefined, undefined, {
                status: 401,
                statusText: "Unauthorized",
                headers: {},
                config: {headers: new AxiosHeaders()},
                data: {},
            }),
        );

        const repo = new WishlistRepositoryImpl();
        await expect(repo.getWishlist()).rejects.toThrow("Session expired. Please sign in again.");
    });
});

describe("WishlistSlice", () => {
    const createTestStore = () =>
        configureStore({
            reducer: {wishlist: wishlistReducer},
        });

    afterEach(() => {
        jest.restoreAllMocks();
        jest.clearAllMocks();
    });

    it("loads, adds, and removes wishlist items", async () => {
        jest.spyOn(WishlistApis, "getWishlistApi").mockResolvedValue({
            status: "success",
            count: 1,
            data: [mockProduct],
        });
        jest.spyOn(WishlistApis, "removeFromWishlistApi").mockResolvedValue({
            status: "success",
            message: "Product removed successfully from your wishlist",
            data: [],
        });
        jest.spyOn(WishlistApis, "addToWishlistApi").mockResolvedValue({
            status: "success",
            message: "Product added successfully to your wishlist",
            data: ["prod-1"],
        });

        const store = createTestStore();

        await store.dispatch(getWishlistThunk());
        expect(store.getState().wishlist.items).toHaveLength(1);
        expect(store.getState().wishlist.wishlistIds).toEqual(["prod-1"]);

        await store.dispatch(removeFromWishlistThunk("prod-1"));
        expect(store.getState().wishlist.items).toHaveLength(0);
        expect(store.getState().wishlist.wishlistIds).toEqual([]);
        expect(Toast.show).toHaveBeenCalled();

        await store.dispatch(addToWishlistThunk(mockProduct));
        expect(store.getState().wishlist.items).toHaveLength(1);
        expect(store.getState().wishlist.wishlistIds).toEqual(["prod-1"]);

        store.dispatch(clearWishlist());
        expect(store.getState().wishlist.items).toHaveLength(0);
    });
});
