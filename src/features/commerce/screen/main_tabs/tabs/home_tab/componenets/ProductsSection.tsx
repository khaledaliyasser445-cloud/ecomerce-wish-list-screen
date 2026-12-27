import {FlatList, StyleSheet, Text, View} from "react-native";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {useEffect, useState} from "react";
import {getProducts} from "@/features/commerce/api/HomeApis.ts";
import ProductCard from "@/features/common/components/ProductCard.tsx";
import ProductsShimmer from "./ProductsShimmer.tsx";


export default function ProductsSection() {
    const [products, setCategories] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        getProducts()
            .then((loadedProducts) => {
                setCategories(loadedProducts)
            }).catch(error => {
            ///SHow error
        }).finally(() => {
            setLoading(false)
        });
    }, [])

    return (
        <View style={styles.containerScreen}>
            <Text style={appTextStyles.darkBlueMedium18}>Top selling</Text>


            {loading ? <ProductsShimmer/> : <FlatList data={products}
                                                        renderItem={
                                                            ({item}) => <ProductCard product={item}/>
                                                        }
                                                        keyExtractor={(item, index) => index.toString()}
                                                        horizontal={true}
                                                        showsHorizontalScrollIndicator={false}/>}
        </View>
    )
}


const styles = StyleSheet.create({
    containerScreen: {
        paddingHorizontal: 16,
    },
})


// <View arg1 = {} arg2 ={} />