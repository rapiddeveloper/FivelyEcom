import {
  Image,
  ImageBackground,
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import {XStack, YStack} from '../../layout/stacks';
import {useFivelyTheme} from '../../../providers/fivelyThemeProvider';
import ProductLabel from '../ProductLabel';
import FavoriteButton from '../../Input/FavoriteButton';
 
export enum LabelKind {
  sale,
  new,
}

 
type ProductCardViewProps = {
  onFavorite: ()=>void
    rating: string;
  price: string;
  oldPrice: string | undefined;
  style?: StyleProp<ViewStyle>
  /**
   * indicates whether product is on sale or new
   */
  productLabel: string | undefined;
  productLabelKind: LabelKind | undefined;
  productPhotoUrl: ImageSourcePropType;
  brandName: string;
  title: string;
 };

/*
type ProductCardProps = {
  product: ProductDetail
}*/

/**
 *
 * @param props ProductCardProps
 * @returns
 */
const ProductCardView = (props: ProductCardViewProps) => {
  const starImg = require('../../../../assets/images/star.png');
  const ratingStars = Array(5).fill(starImg);
  const rating = props.rating; //'10';
  const price = props.price; //displayPrice(props.product);
  const oldPrice: string | undefined = props.oldPrice; //'$20';
  const productLabel = props.productLabel; //'15%';
  const productLabelKind: LabelKind | undefined = props.productLabelKind; //LabelKind.sale;
  const productPhotoUrl: ImageSourcePropType = props.productPhotoUrl; //{uri: "https://res.cloudinary.com/prettycharm/image/upload/q_30,f_webp/v1692640661/inventories/1a60c114-7a8f-48ce-bda8-488bcddf6ff2/d1b1f15b-55f4-4c19-92d2-5939df3d1147/variants/ef53bdb2-7d06-4f44-ab25-8d8285f1c920/photos/photo1.webp"}

  const {theme} = useFivelyTheme();
  const brandName = props.brandName; //'brandName'
  const title = props.title; //'title'

 
  return (
    <YStack gap={5} style={[styles.container, props.style]}>
      <View
        style={{
          backgroundColor: '#C4C4C4',
          width: '100%',
          borderRadius: 8,
          position: 'relative',
        }}>
        <ImageBackground
          borderRadius={8}
          resizeMode="cover"
          source={productPhotoUrl}
          //source={require('../../../assets/images/product-photo.png')}
          style={{height: 184, paddingLeft: 8, paddingTop: 8}}>
          {
            productLabel && (
              <ProductLabel
              kind={LabelKind.sale}
              theme={theme}
              labelTitle={productLabel}
            />
            )
          }
         
        </ImageBackground>
        <FavoriteButton
          source={require('../../../../assets/Tabbar/icons/heart-icon/inactive.png')}
          onPress={() => {props.onFavorite()}}
          style={{position: 'absolute', bottom: -20, right: 0}}
        />
      </View>

      <YStack gap={4} alignItems="flex-start" style={{alignSelf: 'flex-start'}}>
        {
          props.rating && (
            <XStack gap={1} alignItems="center">
            {ratingStars.map((star, i) => (
              <Image key={i} source={star} style={{width: 14, height: 14}} />
            ))}
            <Text
              style={[
                theme.typography.helper,
                {alignSelf: 'center', marginLeft: 1},
              ]}>
              ({rating})
            </Text>
          </XStack>
          )
        }
       
        <Text style={theme.typography.helper}>{brandName}</Text>
        <Text numberOfLines={1} ellipsizeMode='tail' style={[theme.typography.subheads]}>{title}</Text>
        <XStack gap={4}>
          <Text
            style={[
              theme.typography.descriptiveItem,
              {
                textDecorationLine:
                  productLabelKind === LabelKind.sale ? 'line-through' : 'none',
              },
            ]}>
            {price}
          </Text>
          {oldPrice && (
            <Text
              style={[
                {color: theme.colors.sale},
                theme.typography.descriptiveItem,
              ]}>
              {oldPrice}
            </Text>
          )}
        </XStack>
      </YStack>
    </YStack>
  );
};

export default ProductCardView;



 

const styles = StyleSheet.create({
  container: {
    width: 148,
   // backgroundColor: 'yellow',
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
  },
});
