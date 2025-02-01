// Generated with util/create-view.js
import React from 'react';
import {FlatList, Pressable, Text, View} from 'react-native';

import { ShopViewProps } from './Shop.types';
import  styles  from './Shop.styles';
import { FlashList } from '@shopify/flash-list';
import ProductCard from '../../components/display/ProductCard/ProductCard.index';

const ShopView: React.FC<ShopViewProps> = (props) => {

 
  return (
    <FlatList 
       numColumns={2}
       
     // style={{backgroundColor: 'red'}}
      renderItem={({item})=>{
        return (
           <Pressable style={{backgroundColor: 'blue', width: "50%"}} >
               <ProductCard style={{width: "100%"}} product={item} />
           </Pressable>
        )
      }}
      data={props.products}
    />
  )
};

export default ShopView;
