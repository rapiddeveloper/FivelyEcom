// Generated with util/create-view.js
import React, { useEffect } from 'react';

import { HomeProps } from './Home.types';
import HomeView from './Home.view';
import { useProductStore } from '../../stores/ProductsStore';
import { useShallow } from 'zustand/shallow';
import { useNavigation } from '@react-navigation/native';
import { ContentViewStackScreenProps, HomeStackScreenProps } from '../../@types/Navigation';

const Home: React.FC<HomeProps> = (props) => {

  // const navigation = useNavigation<HomeStackScreenProps<'Details'>['navigation']>()
     const navigation = useNavigation<ContentViewStackScreenProps<'Details'>['navigation']>()

  const {products, loadProducts} = useProductStore(useShallow((store)=>({
    products: store.products,
    loadProducts: store.loadProducts
  })))

 
  useEffect(()=>{
      loadHomeProducts()
  }, [])

  const loadHomeProducts = async () => {
      try {
        await loadProducts()
      } catch (error) {
         console.log(error)
      }
  }

  const handleProductClick = (productId: string)=>{
    console.log("product clicked")
    navigation.push('Details', {
      productId
    })
  }

 // console.log(products)

  return (
        <>
         {
          products.length > 0 ? (
            <HomeView onProductClick={handleProductClick} products={products} />
          ):null
         }
        </>
       
  )
};

export default Home;
