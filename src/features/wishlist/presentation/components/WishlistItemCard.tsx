import {ActivityIndicator, Image, Pressable, StyleSheet, Text, View} from "react-native";
import {useAppDispatch, useAppSelector} from "@/AppStore.ts";
import {appColors} from "@/core/AppColors.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import {addToCartThunk, selectProductCount} from "@/features/cart/cart_slice/CartSlice.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {
    removeFromWishlistThunk,
    selectIsWishlistUpdating,
} from "@/features/wishlist/presentation/slice/WishlistSlice.ts";

interface WishlistItemCardProps {
    product: Product;
}

export default function WishlistItemCard({product}: WishlistItemCardProps) {
    const dispatch = useAppDispatch();
    const productId = product.id || product._id;

    const isWishlistUpdating = useAppSelector(state => selectIsWishlistUpdating(state, productId));
    const cartCount = useAppSelector(state => selectProductCount(state, productId));
    const isCartUpdating = useAppSelector(state => Boolean(state.cart.updatingIds[productId]));

    const {price, priceAfterDiscount} = product;
    const hasDiscount = priceAfterDiscount !== undefined && priceAfterDiscount < price;
    const displayPrice = hasDiscount ? priceAfterDiscount : price;

    const handleRemove = () => {
        if (isWishlistUpdating) return;
        dispatch(removeFromWishlistThunk(productId));
    };

    const handleAddToCart = () => {
        if (isCartUpdating) return;
        dispatch(addToCartThunk(product));
    };

    return (
        <View style={styles.card}>
            <Image
                source={{uri: product.imageCover}}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.content}>
                <View style={styles.topRow}>
                    <Text numberOfLines={2} style={[appTextStyles.darkBlueMedium18, styles.title]}>
                        {product.title}
                    </Text>
                    <Pressable
                        onPress={handleRemove}
                        disabled={isWishlistUpdating}
                        hitSlop={8}
                        accessibilityLabel="Remove from wishlist"
                        style={styles.heartButton}>
                        {isWishlistUpdating ? (
                            <ActivityIndicator size="small" color={appColors.blue}/>
                        ) : (
                            <Image
                                source={require("@assets/ic_wishlist.png")}
                                style={styles.heartIcon}
                            />
                        )}
                    </Pressable>
                </View>

                <View style={styles.metaRow}>
                    <View style={styles.ratingBadge}>
                        <Image source={require("@assets/ic_star.png")} style={styles.starIcon}/>
                        <Text style={appTextStyles.darkBlueNormal12}>{product.ratingsAverage}</Text>
                    </View>
                    {product.category?.name ? (
                        <Text numberOfLines={1} style={styles.categoryText}>
                            {product.category.name}
                        </Text>
                    ) : null}
                </View>

                <View style={styles.bottomRow}>
                    <View style={styles.priceContainer}>
                        <Text numberOfLines={1} style={styles.priceText}>
                            EGP {displayPrice}
                        </Text>
                        {hasDiscount && (
                            <Text numberOfLines={1} style={styles.oldPriceText}>
                                EGP {price}
                            </Text>
                        )}
                    </View>

                    <Pressable
                        onPress={handleAddToCart}
                        disabled={isCartUpdating}
                        style={({pressed}) => [
                            styles.addToCartButton,
                            pressed && styles.addToCartButtonPressed,
                        ]}>
                        {isCartUpdating ? (
                            <ActivityIndicator size="small" color={appColors.white}/>
                        ) : (
                            <Text style={appTextStyles.whiteMedium12}>
                                {cartCount > 0 ? `Add More (${cartCount})` : "Add to Cart"}
                            </Text>
                        )}
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        backgroundColor: appColors.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: appColors.lightBlue,
        marginBottom: 16,
        overflow: "hidden",
    },
    image: {
        width: 116,
        height: 124,
        borderRightWidth: 1,
        borderRightColor: appColors.lightBlue,
        backgroundColor: appColors.white,
    },
    content: {
        flex: 1,
        padding: 10,
        justifyContent: "space-between",
        gap: 6,
    },
    topRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 8,
    },
    title: {
        flex: 1,
        fontSize: 15,
        lineHeight: 20,
    },
    heartButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: appColors.blue,
        justifyContent: "center",
        alignItems: "center",
    },
    heartIcon: {
        width: 18,
        height: 18,
        tintColor: appColors.white,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    ratingBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    starIcon: {
        width: 14,
        height: 14,
    },
    categoryText: {
        flex: 1,
        fontSize: 12,
        color: appColors.gray,
    },
    bottomRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    priceContainer: {
        flex: 1,
    },
    priceText: {
        fontSize: 14,
        fontWeight: "600",
        color: appColors.darkBlue,
    },
    oldPriceText: {
        fontSize: 11,
        color: appColors.gray,
        textDecorationLine: "line-through",
    },
    addToCartButton: {
        backgroundColor: appColors.blue,
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 8,
        minWidth: 96,
        alignItems: "center",
        justifyContent: "center",
    },
    addToCartButtonPressed: {
        opacity: 0.85,
    },
});
