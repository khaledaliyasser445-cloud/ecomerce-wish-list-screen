import AsyncStorage from '@react-native-async-storage/async-storage';

export const tokenStorage = {
    save: (token: string) => {
        return AsyncStorage.setItem("token", token)
    },
    get: () => {
        return AsyncStorage.getItem("token")
    }
}