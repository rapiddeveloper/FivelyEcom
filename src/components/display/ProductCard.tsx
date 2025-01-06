import {Image, ImageBackground, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {XStack, YStack} from '../layout/stacks';
import {useFivelyTheme} from '../../providers/fivelyThemeProvider';
import ProductLabel from './ProductLabel';
import {blue} from 'react-native-reanimated/lib/typescript/Colors';
import FavoriteButton from '../Input/FavoriteButton';

export enum LabelKind {
  sale,
  new,
}

const ProductCard = () => {
  const starImg = require('../../../assets/images/star.png');
  const ratingStars = Array(5).fill(starImg);
  const rating = '10';
  const price = '$15';
  const oldPrice: string | undefined = '$20';
  const productLabel = '15%';
  const productLabelKind: LabelKind | undefined = LabelKind.sale;
  const {theme} = useFivelyTheme();

  console.log(ratingStars);

  return (
    <YStack gap={5} style={{width: 148, backgroundColor: 'yellow'}}>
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
          source={require('../../../assets/images/product-photo.png')}
          style={{height: 184, paddingLeft: 8, paddingTop: 8}}>
          <ProductLabel
            kind={LabelKind.sale}
            theme={theme}
            labelTitle={productLabel}
          />
        </ImageBackground>
        <FavoriteButton
          source={require('../../../assets/Tabbar/icons/heart-icon/inactive.png')}
          onPress={() => {}}
          style={{position: 'absolute', bottom: -20, right: 0}}
        />
      </View>

      <YStack gap={4} alignItems="flex-start" style={{alignSelf: 'flex-start'}}>
        <XStack gap={1} alignItems="center">
          {ratingStars.map(star => (
            <Image source={star} style={{width: 14, height: 14}} />
          ))}
          <Text
            style={[
              theme.typography.helper,
              {alignSelf: 'center', marginLeft: 1},
            ]}>
            ({rating})
          </Text>
        </XStack>
        <Text style={theme.typography.helper}>brandName</Text>
        <Text style={theme.typography.subheads}>Title</Text>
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

export default ProductCard;

const styles = StyleSheet.create({});
