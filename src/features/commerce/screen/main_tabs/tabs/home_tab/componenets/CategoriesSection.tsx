import {FlatList, Image, StyleSheet, Text, View} from "react-native";
import {Category} from "@/features/commerce/models/categories_response/CategoriesResponse.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import {useEffect, useState} from "react";
import {getCategories} from "@/features/commerce/api/HomeApis.ts";
import CategoriesShimmer from "./CategoriesShimmer.tsx";

export default function CategoriesSection() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        getCategories()
            .then((loadedCategories) => {
                setCategories(loadedCategories)
            }).catch(error => {
            ///SHow error
        }).finally(() => {
            setLoading(false)
        });
    }, [])

    const cateogryPairs: Category[][] = []
    for (let i = 0; i < categories.length;
         i += 2
    ) {
        cateogryPairs.push(categories.slice(i, i + 2))
    }
    return (
        <View style={styles.containerScreen}>
            <View style={styles.titleRow}>
                <Text style={appTextStyles.darkBlueMedium18}>Categories</Text>
                {/* eslint-disable-next-line react-native/no-inline-styles */}
                <Text style={{...appTextStyles.darkBlueNormal12, textDecorationLine: 'underline'}}>View all</Text>
            </View>
            {loading ? <CategoriesShimmer/> : <FlatList data={cateogryPairs}
                                                        showsHorizontalScrollIndicator={false}
                                                        keyExtractor={(item, index) => index.toString()}
                                                        horizontal={true}
                                                        renderItem={({item}) => <View>
                                                            <CategoryItem category={item[0]}/>
                                                            {item[1] && <CategoryItem category={item[1]}/>}
                                                        </View>}/>}

        </View>
    )
}

// if(undefined , null , 0 , '') -> false

function CategoryItem({category}: { category: Category }) {
    return (<View style={styles.categoryContainer}>
        <Image source={{uri: category.image}} style={styles.categoryImage}/>
        <Text style={appTextStyles.darkBlueNormal14}>{category.name}</Text>
    </View>);
}

const styles = StyleSheet.create({
    containerScreen: {
        marginTop: 16,
        paddingHorizontal: 16,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    categoryImage: {width: 100, height: 100, borderRadius: 50, marginBottom: 8},
    categoryContainer: {
        alignItems: 'center',
        margin: 6
    }
})


// <View arg1 = {} arg2 ={} />