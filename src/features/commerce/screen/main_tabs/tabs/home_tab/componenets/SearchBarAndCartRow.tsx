import {Image, Pressable, StyleSheet, TextInput, View} from "react-native";
import {useNavigation} from "@react-navigation/native";
import type {NativeStackNavigationProp} from "@react-navigation/native-stack";
import type {RootStackParams} from "@/RootNavigation.tsx";
import {appColors} from "@/core/AppColors.ts";

interface SearchBarAndCartRowProps {
    value?: string;
    onChangeText?: (text: string) => void;
    placeholder?: string;
}

export default function SearchBarAndCartRow({
    value,
    onChangeText,
    placeholder = "What do u search for?",
}: SearchBarAndCartRowProps) {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <Image source={require('@assets/ic_search.png')}/>
                <TextInput
                    style={styles.textInput}
                    placeholder={placeholder}
                    placeholderTextColor={appColors.blue}
                    value={value}
                    onChangeText={onChangeText}
                />
            </View>
            <Pressable onPress={() => navigation.navigate("Cart")} hitSlop={8} accessibilityLabel="Open cart">
                <Image source={require('@assets/ic_cart.png')}/>
            </Pressable>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginTop: 20,
        alignItems: "center",
        paddingHorizontal: 16,
    },
    searchContainer: {
        borderColor: appColors.blue,
        borderWidth: 1,
        flexDirection: 'row',
        flex: 1,
        borderRadius: 24,
        paddingVertical: 8,
        alignItems: 'center',
        paddingHorizontal: 24,
        marginEnd: 8
    },
    textInput: {
        flex: 1,
    }
})


// <View arg1 = {} arg2 ={} />