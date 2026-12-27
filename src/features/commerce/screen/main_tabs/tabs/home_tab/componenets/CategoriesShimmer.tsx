import {ActivityIndicator, StyleSheet, View} from "react-native";
import {appColors} from "@/core/AppColors.ts";

export default function CategoriesShimmer() {
    return (
        <View style={styles.container}>
            <ActivityIndicator color={appColors.blue}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 120,
        justifyContent: "center",
        alignItems: "center",
    },
});
