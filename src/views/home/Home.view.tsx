// Generated with util/create-view.js
import React from 'react';
import {
  Button,
  Dimensions,
  ImageBackground,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';

import {HomeViewProps} from './Home.types';
import styles from './Home.styles';
import {YStack} from '../../components/layout/stacks';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {useFivelyTheme} from '../../providers/fivelyThemeProvider';
import FivelyButton from '../../components/Input/FivelyButton';
import ProductCard from '../../components/display/ProductCard/ProductCard.index';
import {previewProducts} from '../../PreviewData';
import ProductsCarousel from '../../components/display/ProductsCarousel';

//import homeImg from '../../../assets/images/home-img.png'

const statusBarHeight = ((): number => {
  return Platform.OS === 'ios' ? 20 : StatusBar.currentHeight ?? 0;
})();

const HomeView: React.FC<HomeViewProps> = props => {
  const {theme} = useFivelyTheme();
  const {height} = Dimensions.get('window');
  const bannerHeight = height * 0.66;
  /*
  const demo = (()=>{

    return (
      <SafeAreaProvider>
      <StatusBar
        translucent
       backgroundColor="transparent"
       barStyle="light-content"
     />
          <View
       style={{
         flex: 1,
         backgroundColor: 'yellow',
         width: '100%',
         
         

        }}
      >
       <ScrollView contentContainerStyle={{ flex: 1}}>
        
        
           <ImageBackground
             resizeMode="cover"
            // style={{height: height * 0.66, width: '100%'}}
             style={{height: "66%", width: '100%', position: 'absolute', top: -20}}

             source={require('../../../assets/images/home-img.png')}>
             
           </ImageBackground>

         
       </ScrollView>
      </View>
     </SafeAreaProvider>
    )

  })()*/

  const banner = (() => {
    return (
      <ImageBackground
        resizeMode="cover"
        style={[styles.banner, {height: bannerHeight}]}
        source={require('../../../assets/images/home-img.png')}>
        <YStack
          gap={18}
          alignItems="flex-start"
          style={styles.bannerTitleContainer}>
          <Text
            style={[
              theme.typography.largeHeadline,
              {color: theme.colors.white},
            ]}>
            Fashion Sale
          </Text>
          <FivelyButton style={{width: '84%', height: 36}} action={() => {}}>
            <Text
              style={[
                theme.typography.descriptiveItem,
                {color: theme.colors.white},
              ]}>
              Check
            </Text>
          </FivelyButton>
        </YStack>
      </ImageBackground>
    );
  })();
  
  return (
    <SafeAreaProvider>
      <StatusBar
        translucent
        backgroundColor={Platform.OS === 'android' ? 'transparent' : undefined}
        barStyle={Platform.OS === 'android' ? 'light-content' : 'default'}
      />
      <SafeAreaView style={styles.container} edges={[]}>
        <ScrollView
          contentContainerStyle={{paddingBlockEnd: 60}}
        //style={{backgroundColor: 'blue'}}
        >
          <YStack gap={32} style={{height: '100%'}} justifyContent="flex-start">
            {banner}
            {/* <ProductCard product={props.products[0]} /> */}
            <ProductsCarousel
              onProductClick={props.onProductClick}
              theme={theme}
              onViewAll={()=>{}}
              heading={'sale'}
              subhead="Super summer sale"
              products={props.products.slice(undefined, 5)}
            />

            <ProductsCarousel
              onProductClick={props.onProductClick}
              theme={theme}
              onViewAll={() => {}}
              heading={'new'}
              subhead="you've never seen it before!"
              products={props.products.slice(5, 9)}
            />
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default HomeView;
