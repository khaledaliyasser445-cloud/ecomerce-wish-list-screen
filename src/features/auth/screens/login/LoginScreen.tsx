import {ActivityIndicator, Image, Pressable, StyleSheet, Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useState} from "react";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import AppTextField from "@/components/AppTextField.tsx";
import {appColors} from "@/core/AppColors.ts";
import {isValidEmail} from "@/features/common/validators/FormValidators.ts";
import {login} from "@/features/auth/api/AuthApis.ts";
import {useNavigation} from "@react-navigation/native";
import type {NativeStackNavigationProp} from "@react-navigation/native-stack";
import type {RootStackParams} from "@/RootNavigation.tsx";
import {parseApiError} from "@/core/ErrorHandler.ts";
import Toast from "react-native-toast-message";


type LoginErrors = { email?: string, password?: string }

///useState - useEffect - useContext - useRef - useMemo - useReducer [React hooks]
export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [formErrors, setFormErrors] = useState<LoginErrors>({});
    const [loading, setLoading] = useState(false);
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();

    const validate = (): boolean => {
        let emailErrorMessage: string | undefined
        let passwordErrorMessage: string | undefined

        if (email.trim().length === 0) {
            emailErrorMessage = "Email is required";
        } else if (!isValidEmail(email)) {
            emailErrorMessage = "Please enter a valid email";
        }

        if (password.trim().length === 0) {
            passwordErrorMessage = "Password is required";
        } else if (password.length < 6) {
            passwordErrorMessage = "Password is too short";
        }
        setFormErrors({email: emailErrorMessage, password: passwordErrorMessage});

        return emailErrorMessage === undefined && passwordErrorMessage === undefined;
    }
    const onLoginClicked = () => {
        if (!validate()) return;
        setLoading(true)
        login(email, password).then((_) => {
            navigation.navigate("MainTabs")

        }).catch((error) => {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: parseApiError(error, 'Invalid email or password.'),
                position: "bottom",
            });
        }).finally(() => {
            setLoading(false);
        })
    }

    return (
        <SafeAreaView style={styles.screenContainer}>
            <View style={{gap: 12}}>
                <Image style={styles.logo} source={require('@assets/img_route_large.png')}/>
                <View style={{height: '10%'}}/>
                <Text style={appTextStyles.whiteSemiBold24}>Welcome Back To Route</Text>
                <Text style={appTextStyles.whiteLight16}>Please sign in with your mail</Text>
                <View style={{height: 12}}/>
                <AppTextField label={"Email"}
                              placeholder={"Write your email"}
                              onChangeText={setEmail} value={email}
                              error={formErrors.email}/>
                <View style={{height: 12}}/>
                <AppTextField label={"Passowrd"}
                              placeholder={"Write your password"}
                              onChangeText={setPassword}
                              value={password}
                              isPassword={true}
                              error={formErrors.password}
                />
                <Text style={[appTextStyles.whiteNormal18, {alignSelf: 'flex-end'}]}>Forgot password</Text>
                <View style={{height: 12}}/>
                <Pressable onPress={onLoginClicked} style={{
                    backgroundColor: appColors.white,
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingVertical: 16,
                    borderRadius: 16,
                }}>
                    {loading ? <ActivityIndicator/> : <Text style={appTextStyles.blueSemiBold20}>
                        Login
                    </Text>}

                </Pressable>
                <Pressable onPress={() => navigation.navigate("SignUp")} hitSlop={8}>
                    <Text style={appTextStyles.whiteNormal18}>
                        Do not have an account? SignUp
                    </Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    screenContainer: {
        padding: 16,
        backgroundColor: appColors.blue,
        flex: 1,
    },
    logo: {alignSelf: "center",}
})
/*
Class {
int counter = 5

build()
}
 */