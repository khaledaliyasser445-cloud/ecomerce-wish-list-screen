import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import Toast from "react-native-toast-message";
import {RootState} from "@/AppStore.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {
    addToWishlistUseCase,
    getWishlistUseCase,
    removeFromWishlistUseCase,
} from "@/features/wishlist/domain/usecases/WishlistUseCases.ts";

interface WishlistState {
    items: Product[];
    wishlistIds: string[];
    loading: boolean;
    error: string | null;
    updatingIds: Record<string, boolean>;
}

const initialState: WishlistState = {
    items: [],
    wishlistIds: [],
    loading: false,
    error: null,
    updatingIds: {},
};

const getErrorMessage = (error: unknown, fallback: string): string =>
    error instanceof Error && error.message ? error.message : fallback;

const getProductId = (product: Product): string => product.id || product._id;

export const getWishlistThunk = createAsyncThunk<
    Product[],
    void,
    {rejectValue: string}
>("wishlist/get", async (_, {rejectWithValue}) => {
    try {
        const response = await getWishlistUseCase.execute();
        return response.data ?? [];
    } catch (error) {
        return rejectWithValue(getErrorMessage(error, "Failed to load wishlist."));
    }
});

export const addToWishlistThunk = createAsyncThunk<
    {product: Product; ids: string[]; message: string},
    Product,
    {rejectValue: string}
>("wishlist/add", async (product, {rejectWithValue}) => {
    const productId = getProductId(product);
    try {
        const response = await addToWishlistUseCase.execute(productId);
        return {
            product,
            ids: response.data ?? [],
            message: response.message || "Added to wishlist",
        };
    } catch (error) {
        return rejectWithValue(getErrorMessage(error, "Failed to add product to wishlist."));
    }
});

export const removeFromWishlistThunk = createAsyncThunk<
    {productId: string; ids: string[]; message: string},
    string,
    {rejectValue: string}
>("wishlist/remove", async (productId, {rejectWithValue}) => {
    try {
        const response = await removeFromWishlistUseCase.execute(productId);
        return {
            productId,
            ids: response.data ?? [],
            message: response.message || "Removed from wishlist",
        };
    } catch (error) {
        return rejectWithValue(getErrorMessage(error, "Failed to remove product from wishlist."));
    }
});

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        clearWishlist: () => initialState,
    },
    extraReducers: builder => {
        builder
            .addCase(getWishlistThunk.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getWishlistThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.items = action.payload;
                state.wishlistIds = action.payload.map(getProductId);
            })
            .addCase(getWishlistThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? "Failed to load wishlist.";
            });

        builder
            .addCase(addToWishlistThunk.pending, (state, action) => {
                const productId = getProductId(action.meta.arg);
                state.updatingIds[productId] = true;
            })
            .addCase(addToWishlistThunk.fulfilled, (state, action) => {
                const {product, ids, message} = action.payload;
                const productId = getProductId(product);
                delete state.updatingIds[productId];

                state.wishlistIds = ids.length > 0
                    ? ids
                    : Array.from(new Set([...state.wishlistIds, productId]));

                const exists = state.items.some(item => getProductId(item) === productId);
                if (!exists) {
                    state.items.unshift(product);
                }

                Toast.show({
                    type: "success",
                    text1: "Wishlist",
                    text2: message,
                    position: "bottom",
                });
            })
            .addCase(addToWishlistThunk.rejected, (state, action) => {
                const productId = getProductId(action.meta.arg);
                delete state.updatingIds[productId];
                Toast.show({
                    type: "error",
                    text1: "Wishlist Error",
                    text2: action.payload ?? "Could not add item to wishlist.",
                    position: "bottom",
                });
            });

        builder
            .addCase(removeFromWishlistThunk.pending, (state, action) => {
                state.updatingIds[action.meta.arg] = true;
            })
            .addCase(removeFromWishlistThunk.fulfilled, (state, action) => {
                const {productId, ids, message} = action.payload;
                delete state.updatingIds[productId];

                state.wishlistIds = ids;
                state.items = state.items.filter(item => getProductId(item) !== productId);

                Toast.show({
                    type: "success",
                    text1: "Wishlist",
                    text2: message,
                    position: "bottom",
                });
            })
            .addCase(removeFromWishlistThunk.rejected, (state, action) => {
                delete state.updatingIds[action.meta.arg];
                Toast.show({
                    type: "error",
                    text1: "Wishlist Error",
                    text2: action.payload ?? "Could not remove item from wishlist.",
                    position: "bottom",
                });
            });
    },
});

export default wishlistSlice.reducer;
export const {clearWishlist} = wishlistSlice.actions;

export const selectWishlistItems = (state: RootState): Product[] => state.wishlist.items;
export const selectWishlistLoading = (state: RootState): boolean => state.wishlist.loading;
export const selectWishlistError = (state: RootState): string | null => state.wishlist.error;
export const selectIsInWishlist = (state: RootState, productId: string): boolean =>
    state.wishlist.wishlistIds.includes(productId);
export const selectIsWishlistUpdating = (state: RootState, productId: string): boolean =>
    Boolean(state.wishlist.updatingIds[productId]);
