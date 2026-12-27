import {ActivityIndicator, StyleSheet, View} from "react-native";
import {appColors} from "@/core/AppColors.ts";

export default function ProductsShimmer() {
    return (
        <View style={styles.container}>
            <ActivityIndicator color={appColors.blue}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 200,
        justifyContent: "center",
        alignItems: "center",
    },
});
