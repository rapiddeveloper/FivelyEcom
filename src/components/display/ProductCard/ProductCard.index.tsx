import {View, Text, StyleProp, ViewStyle} from 'react-native';
import React, { useEffect, useState } from 'react';
import ProductCardView, { LabelKind } from './ProductCard.view';
import {Product, ProductDetail} from '../../../@types/Product';
import { StyleProps } from 'react-native-reanimated';

type ProductCardProps = {
  product: Product
  style?: StyleProp<ViewStyle>
};

export default function ProductCard(props: ProductCardProps) {

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null)

  const {product} = props
 
  const selectedVariant = (()=>{
    return product.productDetails.find((variant)=> variant.productDetailId === selectedVariantId)
  })()


  const handleFavorite = ()=>{

  }
  

  useEffect(()=>{
    if (props.product.productDetails.length > 0) {
        setSelectedVariantId(props.product.productDetails[0].productDetailId)
    }

  }, [props.product])

  return selectedVariant && (
    <ProductCardView
      style={props.style}
      onFavorite={()=> handleFavorite()}
      rating={product.avgRating ? String(product.avgRating) : ''}
      price={displayPrice(selectedVariant)}
      oldPrice={selectedVariant.discountInfo.couponId ? displayOldPrice(selectedVariant) : undefined}
      productLabel={selectedVariant.discountInfo.couponId ? displayDiscount(selectedVariant) : undefined}
      productLabelKind={selectedVariant.discountInfo.couponId ? LabelKind.sale : undefined}
      productPhotoUrl={{uri: selectedVariant.photos.photo1.url}}
      brandName={'Vesace'}
      title={product.title}
     />
  );
}

const displayPrice = (product: ProductDetail): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.discountInfo.couponId ? product.discountInfo.value : product.sellingPrice);
};

const displayOldPrice = (product: ProductDetail): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(product.sellingPrice);
  };

  const displayDiscount = (product: ProductDetail): string => {
    return '-' + new Intl.NumberFormat('en-US', {
      style: 'percent',
       
      //percent: ''
    }).format(product.discountInfo.percentOff * 0.01);
  };
