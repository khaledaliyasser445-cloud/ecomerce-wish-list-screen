import MainTabsScreen from "@/features/commerce/screen/main_tabs/MainTabs.tsx";
import CartScreen from "@/features/cart/screens/cart/CartScreen.tsx";
import LoginScreen from "@/features/auth/screens/login/LoginScreen.tsx";
import SignUpScreen from "@/features/auth/screens/signup/SignUpScreen.tsx";
import {createStaticNavigation} from "@react-navigation/native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {useEffect, useState} from "react";
import {tokenStorage} from "@/core/TokenStorage.ts";
import {ActivityIndicator} from "react-native";

export type RootStackParams = {
    Login: undefined;
    SignUp: undefined;
    MainTabs: undefined
    Cart: undefined
}
export default function RootNavigation() {
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        tokenStorage.get().then((savedToken) => {
            setToken(savedToken)
        }).finally(() => {
            setLoading(false)
        })
    }, [])

    if (loading) {
        ///todo: replace with splash
        return <ActivityIndicator/>
    }

    const Stack = createNativeStackNavigator<RootStackParams>({
        initialRouteName: token ? "MainTabs" : 'Login',
        screenOptions: {
            headerShown: false
        },
        screens: {
            Login: {
                screen: LoginScreen,
            },
            SignUp: {
                screen: SignUpScreen,
            },
            MainTabs: {
                screen: MainTabsScreen,
            },
            Cart: {
                screen: CartScreen,
            },
        },
    });
    const Navigation = createStaticNavigation(Stack);

    return (<Navigation/>);
    // return (
    // );
}