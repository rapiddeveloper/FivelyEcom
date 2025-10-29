// Generated with util/create-view.js
import React from 'react';
import {Text, View} from 'react-native';

import { DetailsViewProps } from './Details.types';
import  styles  from './Details.styles';
import { useRoute } from '@react-navigation/native';
import { ContentViewStackScreenProps } from '../../@types/Navigation';

const DetailsView: React.FC<DetailsViewProps> = (props) => {

  const route = useRoute<ContentViewStackScreenProps<'Details'>['route']>()
  const {productId} = route.params

  return (
    <Text style={styles.text}>Details of product: {productId}</Text>
  )
};

export default DetailsView;
