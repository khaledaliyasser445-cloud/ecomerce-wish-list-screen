import {Pressable, StyleSheet, Text, TextInput, TextInputProps, View} from "react-native";
import {appTextStyles} from "../core/AppTextStyles.ts";
import {appColors} from "../core/AppColors.ts";
import {useState} from "react";

type AppTextFieldProps = {
    label: string,
    error?: string,
    isPassword?: boolean,
} & TextInputProps

export default function AppTextField({label, error, isPassword = false, ...inputProps}: AppTextFieldProps) {
    const [hiddenPassword, setHiddenPassword] = useState(true);

    return (<View>
        <Text style={appTextStyles.whiteNormal18}>{label}</Text>
        <View>
            <TextInput {...inputProps}
                       secureTextEntry={isPassword ? hiddenPassword : false}
                       style={[styles.textInput, error ? {borderColor: appColors.red, borderWidth: 1} : null]}/>
            {isPassword && <Pressable style={{
                position: 'absolute',
                top: 0,
                right: 8,
                bottom: 0,
            }} onPress={() => {
                setHiddenPassword(!hiddenPassword)
            }}>
                <View style={{
                    justifyContent: "center",
                    alignItems: "center",
                    flex: 1
                }}> <Text>
                    {hiddenPassword ? "Show" : "hide"}
                </Text></View>
            </Pressable>}
        </View>

        {error && <Text style={[appTextStyles.redNormal12, {marginTop: 4}]}>{error}</Text>}
    </View>)
}

const styles = StyleSheet.create({
    textInput: {
        backgroundColor: appColors.white,
        borderRadius: 16,
        paddingVertical: 20,
        marginTop: 8,
    }
})