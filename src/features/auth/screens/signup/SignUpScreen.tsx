import {useState} from "react";
import {
    ActivityIndicator,
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useNavigation} from "@react-navigation/native";
import type {NativeStackNavigationProp} from "@react-navigation/native-stack";
import Toast from "react-native-toast-message";
import AppTextField from "@/components/AppTextField.tsx";
import {appColors} from "@/core/AppColors.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import {parseApiError} from "@/core/ErrorHandler.ts";
import {signup} from "@/features/auth/api/AuthApis.ts";
import {isValidEmail} from "@/features/common/validators/FormValidators.ts";
import type {RootStackParams} from "@/RootNavigation.tsx";

type SignUpErrors = {
    name?: string;
    phone?: string;
    email?: string;
    password?: string;
    rePassword?: string;
};

export default function SignUpScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rePassword, setRePassword] = useState("");
    const [formErrors, setFormErrors] = useState<SignUpErrors>({});
    const [loading, setLoading] = useState(false);

    const validate = (): boolean => {
        const errors: SignUpErrors = {};

        if (name.trim().length < 3) {
            errors.name = "Name must be at least 3 characters";
        }
        if (!/^01[0125][0-9]{8}$/.test(phone.trim())) {
            errors.phone = "Enter a valid Egyptian phone number (01xxxxxxxxx)";
        }
        if (email.trim().length === 0) {
            errors.email = "Email is required";
        } else if (!isValidEmail(email.trim())) {
            errors.email = "Please enter a valid email";
        }
        if (password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }
        if (rePassword !== password) {
            errors.rePassword = "Passwords do not match";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const onSignUpClicked = () => {
        if (!validate() || loading) return;
        setLoading(true);
        signup({
            name: name.trim(),
            email: email.trim(),
            password,
            rePassword,
            phone: phone.trim(),
        })
            .then(() => {
                Toast.show({
                    type: "success",
                    text1: "Account Created",
                    text2: "Welcome to Route Commerce!",
                    position: "bottom",
                });
                navigation.reset({
                    index: 0,
                    routes: [{name: "MainTabs"}],
                });
            })
            .catch(error => {
                Toast.show({
                    type: "error",
                    text1: "Sign Up Failed",
                    text2: parseApiError(error, "Could not create account."),
                    position: "bottom",
                });
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <SafeAreaView style={styles.screenContainer}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === "ios" ? "padding" : "height"}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    keyboardDismissMode="on-drag"
                    contentContainerStyle={styles.scrollContent}>
                    <Pressable onPress={Keyboard.dismiss} accessible={false}>
                        <View style={styles.form}>
                    <Image style={styles.logo} source={require("@assets/img_route_large.png")}/>
                    <AppTextField
                        label="Full Name"
                        placeholder="Enter your full name"
                        value={name}
                        onChangeText={setName}
                        error={formErrors.name}
                    />
                    <AppTextField
                        label="Mobile Number"
                        placeholder="01xxxxxxxxx"
                        value={phone}
                        onChangeText={setPhone}
                        error={formErrors.phone}
                    />
                    <AppTextField
                        label="E-mail address"
                        placeholder="Enter your email address"
                        value={email}
                        onChangeText={setEmail}
                        error={formErrors.email}
                    />
                    <AppTextField
                        label="Password"
                        placeholder="Enter your password"
                        value={password}
                        onChangeText={setPassword}
                        isPassword={true}
                        error={formErrors.password}
                    />
                    <AppTextField
                        label="Re-enter Password"
                        placeholder="Confirm your password"
                        value={rePassword}
                        onChangeText={setRePassword}
                        isPassword={true}
                        error={formErrors.rePassword}
                    />

                    <Pressable onPress={onSignUpClicked} disabled={loading} style={styles.submitButton}>
                        {loading ? (
                            <ActivityIndicator color={appColors.blue}/>
                        ) : (
                            <Text style={appTextStyles.blueSemiBold20}>Sign up</Text>
                        )}
                    </Pressable>

                    <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
                        <Text style={[appTextStyles.whiteNormal18, styles.loginLink]}>
                            Already have an account? Login
                        </Text>
                    </Pressable>
                        </View>
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    screenContainer: {
        flex: 1,
        backgroundColor: appColors.blue,
        paddingHorizontal: 16,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    form: {
        gap: 14,
        paddingVertical: 16,
    },
    logo: {
        alignSelf: "center",
        marginBottom: 8,
    },
    submitButton: {
        backgroundColor: appColors.white,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 16,
        borderRadius: 16,
        marginTop: 8,
    },
    loginLink: {
        textAlign: "center",
        marginTop: 4,
    },
});
