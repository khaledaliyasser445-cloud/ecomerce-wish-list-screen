/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {StatusBar, useColorScheme} from 'react-native';
import {
    SafeAreaProvider, SafeAreaView,
} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from "react-native-gesture-handler";
import RootNavigation from "@/RootNavigation.tsx";
import {Provider} from "react-redux";
import {appStore} from "@/AppStore.ts";
import Toast from "react-native-toast-message";

// jsx -> java script xml

function App() {
    const isDarkMode = useColorScheme() === 'dark';

    return (
        <Provider store={appStore}>
            <GestureHandlerRootView>
                <SafeAreaProvider>
                    <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'}/>
                    <AppContent/>
                </SafeAreaProvider>
            </GestureHandlerRootView>
        </Provider>


    );
}

function AppContent() {
    return (
        <>
            <SafeAreaView style={{flex: 1}}>
                <RootNavigation/>
            </SafeAreaView>
            <Toast/>
        </>

    );
}

export default App;