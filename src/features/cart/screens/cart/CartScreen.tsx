import {FlatList, Pressable, StyleSheet, Text, View} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {useAppSelector} from "@/AppStore.ts";
import {appColors} from "@/core/AppColors.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";

export default function CartScreen() {
    const navigation = useNavigation();
    const cart = useAppSelector(state => state.cart.response.data);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
                    <Text style={appTextStyles.darkBlueMedium18}>Back</Text>
                </Pressable>
                <Text style={appTextStyles.darkBlueMedium18}>Cart</Text>
                <View style={styles.headerSpacer}/>
            </View>
            {cart.products.length === 0 ? (
                <View style={styles.empty}>
                    <Text style={appTextStyles.grayMedium18}>Your cart is empty</Text>
                </View>
            ) : (
                <FlatList
                    data={cart.products}
                    keyExtractor={(item, index) => item._id || String(index)}
                    contentContainerStyle={styles.list}
                    renderItem={({item}) => (
                        <View style={styles.row}>
                            <Text numberOfLines={1} style={[appTextStyles.darkBlueNormal14, styles.itemTitle]}>
                                {item.product.title}
                            </Text>
                            <Text style={appTextStyles.darkBlueNormal14}>
                                x{item.count} · EGP {item.price}
                            </Text>
                        </View>
                    )}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, backgroundColor: appColors.white},
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: appColors.lightGray,
    },
    headerSpacer: {width: 40},
    empty: {flex: 1, justifyContent: "center", alignItems: "center"},
    list: {padding: 16, gap: 12},
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: appColors.lightBlue,
    },
    itemTitle: {flex: 1, marginRight: 12},
});
