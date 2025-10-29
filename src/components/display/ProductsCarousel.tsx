import { Button, Pressable, ScrollView, Text, View } from 'react-native'
import React, { Component, useState } from 'react'
import { Product } from '../../@types/Product'
import { XStack, YStack } from '../layout/stacks'
 import ProductCard from './ProductCard/ProductCard.index'
import { FivelyTheme } from '../../@types/FivelyTheme'
//import { Button } from '@react-navigation/elements'

type ProductsCarouselProps = {
    products: Product[]
    heading: string
    subhead: string 
    theme: FivelyTheme
    onViewAll: ()=>void
    onProductClick: (productId: string)=>void
}

 function ProductsCarousel(props: ProductsCarouselProps) {

    const {theme} = props
    const [isPressed, setIsPressed] = useState(false)
  
    return (
      <YStack gap={20} style={{width: "100%"}}>
        <XStack gap={0} justifyContent='space-between' style={{width: "100%",  paddingInlineStart: 16}}>
            <YStack gap={4} alignItems='flex-start'>
            <Text style={[theme.typography.headline, {textTransform: 'capitalize'}]}>{props.heading}</Text>
            <Text style={[theme.typography.helper, {textTransform: 'capitalize'}]}>{props.subhead}</Text>
            </YStack>
           
             <Pressable  style={({ pressed }) => [{backgroundColor: 'transparant', padding: 16}, pressed && {color: 'red'}]} onPress={() => {
                setIsPressed(true)
                props.onViewAll()
                setTimeout(()=>{
                    setIsPressed(false)

                }, 100)

             }}>
                      <Text style={[theme.typography.helper, {color: isPressed ? 'rgba(0,0,0,0.24)' : theme.colors.black, textTransform: 'capitalize'}]}>View All</Text>
             </Pressable>
           
        </XStack>
        <ScrollView showsHorizontalScrollIndicator={false}  horizontal style={{width: "100%"}} contentContainerStyle={{ columnGap: 17,   paddingInline: 17}} >
            {
               props.products.map(product => (
                <Pressable key={product.productId} onPress={()=>props.onProductClick(product.productId)}>
                    <ProductCard  product={product} />
                </Pressable>
               ))
            }
        </ScrollView>
      </YStack>
    )
  
}

export default ProductsCarousel