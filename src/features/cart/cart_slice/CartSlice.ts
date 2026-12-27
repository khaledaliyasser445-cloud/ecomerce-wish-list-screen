import {createAsyncThunk, createSlice, isAnyOf, PayloadAction} from "@reduxjs/toolkit";
import {CartResponse} from "@/features/cart/model/CartResponse.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {RootState} from "@/AppStore.ts";
import {addToCart, getCart, removeFromCart, updateProductInCart} from "@/features/cart/api/CartApis.ts";

///Bloc - Provider

interface CartState {
    response: CartResponse
    loading: boolean
    updatingIds: Record<string, boolean>
}

const initialState: CartState = {
    response: {
        status: "",
        numOfCartItems: 0,
        cartId: "",
        data: {
            _id: "",
            cartOwner: "",
            products: [],
            totalCartPrice: 0
        }
    },
    loading: false,
    updatingIds: {}
}

const cartSlice = createSlice({
    name: "cart",
    initialState: initialState,
    reducers: {
        clearCart: () => initialState,
        // addToCart: (state, action: PayloadAction<Product>) => {
        //     console.log("addToCart");
        //     const product = action.payload
        //     const cartEntries = state.response.data.products
        //     const cartEntry = cartEntries.find((item) => item.product._id === product.id)
        //     if (cartEntry) {
        //         cartEntry.count += 1;
        //     } else {
        //         cartEntries.push({
        //             count: 1,
        //             _id: "",
        //             product: product,
        //             price: product.price
        //         })
        //     }
        // },
        // updateCartQty: (state, action: PayloadAction<{ count: number, productId: string }>) => {
        //     const {productId, count} = action.payload
        //     const cartEntries = state.response.data.products
        //     const cartEntry =
        //         cartEntries.find((item) => item.product._id === productId)
        //     if (cartEntry) {
        //         cartEntry.count = count
        //     }
        // },
        // removeFromCart: (state, action: PayloadAction<Product>) => {
        //     const product = action.payload
        //     const cartEntries = state.response.data.products
        //     const cartEntry = cartEntries.find((item) => item.product._id === product.id)
        //     if (cartEntry) {
        //         state.response.data.products = cartEntries.filter((item) => item.product._id !== product.id)
        //     }
        // }
    },
    extraReducers: builder => {
        // getCartThunk.rejected
        // getCartThunk.fulfilled
        // getCartThunk.pending
        builder.addCase(getCartThunk.pending, state => {
            state.loading = true
        }).addCase(getCartThunk.fulfilled, state => {
            state.loading = false
        }).addCase(getCartThunk.rejected, state => {
            state.loading = false
        })

        builder.addMatcher(isAnyOf(addToCartThunk.pending,
            updateProductInCartThunk.pending,
            removeFromCartThunk.pending), (state, action) => {
            let productId = "productId" in action.meta.arg ? action.meta.arg.productId : action.meta.arg.id
            state.updatingIds[productId] = true
        })
        builder.addMatcher(isAnyOf(getCartThunk.fulfilled,
            addToCartThunk.fulfilled,
            updateProductInCartThunk.fulfilled,
            removeFromCartThunk.fulfilled), (state, action) => {
            state.response = action.payload
        })

        builder.addMatcher(isAnyOf(addToCartThunk.fulfilled,
            updateProductInCartThunk.fulfilled,
            removeFromCartThunk.fulfilled,
            addToCartThunk.rejected,
            updateProductInCartThunk.rejected,
            removeFromCartThunk.rejected), (state, action) => {
            let productId = "productId" in action.meta.arg ? action.meta.arg.productId : action.meta.arg.id
            delete state.updatingIds[productId]
        })
    }
});

export const getCartThunk = createAsyncThunk("cart/get", async (_: void, {rejectWithValue}) => {
    try {
        return await getCart()
    } catch (e) {
        return rejectWithValue(`${e}`)
    }
})
export const addToCartThunk = createAsyncThunk("cart/add", async (product: Product, {rejectWithValue}) => {
    try {
        return await addToCart(product.id)
    } catch (e) {
        return rejectWithValue(`${e}`)
    }
})
export const removeFromCartThunk = createAsyncThunk("cart/remove", async (product: Product, {rejectWithValue}) => {
    try {
        return await removeFromCart(product.id)
    } catch (e) {
        return rejectWithValue(`${e}`)
    }
})
export const updateProductInCartThunk = createAsyncThunk("cart/update", async ({productId, count}: {
    productId: string,
    count: string
}, {rejectWithValue}) => {
    try {
        return await updateProductInCart(productId, count)
    } catch (e) {
        return rejectWithValue(`${e}`)
    }
})

export default cartSlice.reducer;
export const {clearCart} = cartSlice.actions;
// export const {addToCart, updateCartQty, removeFromCart} = cartSlice.actions;

export const selectProductCount = (state: RootState, productId: string) =>
    state.cart.response.data.products.find((item) => item.product.id === productId)?.count ?? 0