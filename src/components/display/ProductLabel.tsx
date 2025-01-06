import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {FivelyTheme} from '../../@types/FivelyTheme';
import {YStack} from '../layout/stacks';
import {LabelKind} from './ProductCard/ProductCard.view';

type ProductLabelProps = {
  theme: FivelyTheme;
  labelTitle: string;
  kind: LabelKind;
};

const ProductLabel = (props: ProductLabelProps) => {
  const {theme, labelTitle, kind} = props;

  return (
    <YStack
      gap={0}
      style={{
        backgroundColor:
          kind === LabelKind.sale ? theme.colors.sale : theme.colors.black,
        borderRadius: 29,
        width: 40,
        height: 24,
      }}>
      <Text
        style={[
          theme.typography.subheads,
          {fontSize: 11, color: theme.colors.white},
        ]}>
        {labelTitle}
      </Text>
    </YStack>
  );
};

export default ProductLabel;

const styles = StyleSheet.create({});
