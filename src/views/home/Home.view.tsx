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
import {SafeAreaProvider, SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import { useFivelyTheme } from '../../providers/fivelyThemeProvider';
import FivelyButton from '../../components/Input/FivelyButton';

//import homeImg from '../../../assets/images/home-img.png'

const statusBarHeight = ((): number=>{

  return Platform.OS === 'ios' ? 20 : StatusBar.currentHeight ?? 0

})()

const HomeView: React.FC<HomeViewProps> = props => {

  const {theme} = useFivelyTheme()
  const { height } = Dimensions.get('window');
  const bannerHeight = height * 0.66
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

 
  return (
    
  
      <SafeAreaProvider>
       <StatusBar
        translucent
        backgroundColor="transparent"
       // barStyle="light-content"
      />
          <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: 'yellow',
          width: '100%',
         }}
       >
        <ScrollView  style={{backgroundColor: 'blue'}}>
          <YStack gap={10} style={{height: "100%"}} justifyContent="flex-start">
           
           
            <ImageBackground
              resizeMode="cover"
             style={{height: bannerHeight, width: '100%', justifyContent: 'flex-end'}}
              source={require('../../../assets/images/home-img.png')}>
              <YStack
                gap={18}
                alignItems='flex-start'
                style={{
                 // backgroundColor: 'blue',
                  width: 190,
                   marginLeft: 16,
                   marginBottom: 32,
                  alignSelf: 'flex-start'
              
                }}>
                <Text style={[theme.typography.largeHeadline, {color: theme.colors.white}]}>Fashion Sale</Text>
                 <FivelyButton style={{width: "84%", height: 36}} action={()=>{}}>
                   <Text style={[theme.typography.descriptiveItem, {color: theme.colors.white} ]}>CHECK</Text>
                </FivelyButton>
              </YStack>
            </ImageBackground>
             
        
          </YStack>
         
        </ScrollView>
        </SafeAreaView>
      </SafeAreaProvider>
  );
};

export default HomeView;
