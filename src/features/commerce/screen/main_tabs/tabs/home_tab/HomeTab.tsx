import {Image, ScrollView, StyleSheet, View} from "react-native";
import SearchBarAndCartRow from "./componenets/SearchBarAndCartRow.tsx";
import BannerSection from "./componenets/BannerSection.tsx";
import CategoriesSection from "./componenets/CategoriesSection.tsx";
import ProductsSection from "./componenets/ProductsSection.tsx";


export default function HomeTab() {
    return (
        <ScrollView>
            <View style={styles.containerScreen}>
                <Image style={{marginHorizontal: 16,}} source={require('@assets/ic_route_small.png')}/>
                <SearchBarAndCartRow/>
                <BannerSection/>
                <CategoriesSection/>
                <ProductsSection/>
            </View>
        </ScrollView>

    )
}
const styles = StyleSheet.create({
    containerScreen: {
        height: '100%',
        alignItems: 'stretch'
    }
})


// <View arg1 = {} arg2 ={} />