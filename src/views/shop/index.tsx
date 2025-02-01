// Generated with util/create-view.js
import React from 'react';

import { ShopProps } from './Shop.types';
import ShopView from './Shop.view';
import { previewProducts } from '../../PreviewData';

const Shop: React.FC<ShopProps> = (props) => {


   return (
         <ShopView products={Array(20).fill(previewProducts[0])} />
        
  )
};

export default Shop;
