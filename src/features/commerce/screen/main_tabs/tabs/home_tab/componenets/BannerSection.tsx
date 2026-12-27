import {Image, StyleSheet, useWindowDimensions, View} from "react-native";
import {Carousel} from "react-native-reanimated-carousel";

export default function BannerSection() {
/// MediaQuery.of(context).size.width
    const {width} = useWindowDimensions();
    const data = [require('@assets/ads_image.png'),
        require('@assets/ads_image.png'),
        require('@assets/ads_image.png')];
    return (
        <View style={styles.container}>
            <Carousel
                style={{width, height: 200}}
                data={data}
                ///itemBuilder: (context, index) => Widget
                renderItem={({item}) => (
                    <Image style={{marginHorizontal: 8}} source={item}/>
                )}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container: {marginTop: 16}
})


// <View arg1 = {} arg2 ={} />