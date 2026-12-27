import {ActivityIndicator, Image, Pressable, Text, View} from "react-native";
import {appColors} from "@/core/AppColors.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";

type QuantityControlProps = {
    count: number;
    onIncrease: () => void;
    onDecrease: () => void;
    loading?: boolean;
}

export default function QuantityControl({count, onDecrease, onIncrease, loading}: QuantityControlProps) {
    return (<View style={{
        flexDirection: 'row',
        backgroundColor: appColors.blue,
        borderRadius: 20,
        paddingHorizontal: 5,
        paddingVertical: 8,
    }}>
        <Pressable onPress={onDecrease}>
            <Image source={require('@assets/ic_minus_outlined.png')}/>
        </Pressable>
        <View style={{width: 8}}/>
        {loading ? <ActivityIndicator/> :
            <Text style={appTextStyles.whiteLight16}>
                {count}
            </Text>}
        <View style={{width: 8}}/>
        <Pressable onPress={onIncrease}>
            <Image source={require('@assets/ic_plus_outlined.png')}/>
        </Pressable>
    </View>);
}
