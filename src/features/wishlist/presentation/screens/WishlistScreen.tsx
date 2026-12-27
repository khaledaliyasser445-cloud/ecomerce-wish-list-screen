import {useMemo, useState} from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    RefreshControl,
    StyleSheet,
    Text,
    View,
} from "react-native";
import {useAppDispatch, useAppSelector} from "@/AppStore.ts";
import {appColors} from "@/core/AppColors.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import SearchBarAndCartRow from "@/features/commerce/screen/main_tabs/tabs/home_tab/componenets/SearchBarAndCartRow.tsx";
import WishlistItemCard from "@/features/wishlist/presentation/components/WishlistItemCard.tsx";
import {
    getWishlistThunk,
    selectWishlistError,
    selectWishlistItems,
    selectWishlistLoading,
} from "@/features/wishlist/presentation/slice/WishlistSlice.ts";

export default function WishlistScreen() {
    const dispatch = useAppDispatch();
    const items = useAppSelector(selectWishlistItems);
    const loading = useAppSelector(selectWishlistLoading);
    const error = useAppSelector(selectWishlistError);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredItems = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return items;
        return items.filter(item => item.title.toLowerCase().includes(query));
    }, [items, searchQuery]);

    const handleRefresh = () => {
        dispatch(getWishlistThunk());
    };

    const renderBody = () => {
        if (loading && items.length === 0) {
            return (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color={appColors.blue}/>
                    <Text style={styles.statusSubtitle}>Loading your wishlist...</Text>
                </View>
            );
        }

        if (error && items.length === 0) {
            return (
                <View style={styles.centerContainer}>
                    <Text style={appTextStyles.darkBlueMedium18}>Could not load wishlist</Text>
                    <Text style={styles.statusSubtitle}>{error}</Text>
                    <Pressable onPress={handleRefresh} style={styles.primaryButton}>
                        <Text style={appTextStyles.whiteMedium12}>Retry</Text>
                    </Pressable>
                </View>
            );
        }

        if (filteredItems.length === 0) {
            const isSearching = searchQuery.trim().length > 0;
            return (
                <View style={styles.centerContainer}>
                    <View style={styles.emptyIconCircle}>
                        <Image
                            source={require("@assets/ic_wishlist.png")}
                            style={styles.emptyIcon}
                        />
                    </View>
                    <Text style={appTextStyles.darkBlueMedium18}>
                        {isSearching ? "No matching products" : "Your wishlist is empty"}
                    </Text>
                    <Text style={styles.statusSubtitle}>
                        {isSearching
                            ? "Try searching with a different keyword."
                            : "Tap the heart icon on any product to save it here."}
                    </Text>
                    {!isSearching && (
                        <Pressable onPress={handleRefresh} style={styles.primaryButton}>
                            <Text style={appTextStyles.whiteMedium12}>Refresh</Text>
                        </Pressable>
                    )}
                </View>
            );
        }

        return (
            <FlatList
                data={filteredItems}
                keyExtractor={item => item.id || item._id}
                renderItem={({item}) => <WishlistItemCard product={item}/>}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={loading}
                        onRefresh={handleRefresh}
                        colors={[appColors.blue]}
                        tintColor={appColors.blue}
                    />
                }
            />
        );
    };

    return (
        <View style={styles.container}>
            <Image
                style={styles.logo}
                source={require("@assets/ic_route_small.png")}
            />
            <SearchBarAndCartRow
                value={searchQuery}
                onChangeText={setSearchQuery}
            />
            {renderBody()}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appColors.white,
    },
    logo: {
        marginHorizontal: 16,
    },
    listContent: {
        padding: 16,
        paddingBottom: 24,
    },
    centerContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 32,
        gap: 10,
    },
    emptyIconCircle: {
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: appColors.lightGray,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 4,
    },
    emptyIcon: {
        width: 32,
        height: 32,
        tintColor: appColors.blue,
    },
    statusSubtitle: {
        fontSize: 14,
        color: appColors.gray,
        textAlign: "center",
    },
    primaryButton: {
        marginTop: 8,
        backgroundColor: appColors.blue,
        borderRadius: 20,
        paddingHorizontal: 24,
        paddingVertical: 10,
    },
});
