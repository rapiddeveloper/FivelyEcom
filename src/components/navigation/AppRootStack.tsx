import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import HomeStack from './HomeStack';
import {ContentViewStackParamList, FivelyTab, MainTabsParamList} from '../../@types/Navigation';
import Shop from './ShopStack';
import Bag from './BagStack';
import Favorites from './Favorites';
import Profile from './Profile';
import {useLinkBuilder, useTheme} from '@react-navigation/native';
import React, {useContext} from 'react';
import {Image, ImageSourcePropType, Text, View} from 'react-native';
import {PlatformPressable} from '@react-navigation/elements';
import {XStack, YStack} from '../layout/stacks';
import {useFivelyTheme} from '../../providers/fivelyThemeProvider';
import ShopStack from './ShopStack';
import BagStack from './BagStack';
import HomeIcon from '../../../assets/icons/HomeIcon';
import BagIcon from '../../../assets/icons/BagIcon';
import { FivelyTheme } from '../../@types/FivelyTheme';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Details from '../../views/details';




const MainTabs = createBottomTabNavigator<MainTabsParamList>();

function MyTabBar({state, descriptors, navigation}: any) {
  const {colors} = useTheme();
  const {buildHref} = useLinkBuilder();
  const {theme} = useFivelyTheme();

  return (
    <XStack
      gap={10}
      style={{
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingInline: 26,
        paddingTop: 8,
        position: 'absolute',
        bottom: 0,
      }}>
      {state.routes.map((route: any, index: any) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <PlatformPressable
            key={label}
            href={buildHref(route.name, route.params)}
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{flex: 1}}>
              <TabItem theme={theme} isFocused={isFocused} label={label} />
          </PlatformPressable>
        );
      })}
    </XStack>
  );
}

const imgPathForLabel = (label: string): ImageSourcePropType => {
  //let path = "../../assets/Tabbar/icons/heart-icon/inactive.png"
  let path = '../../../assets/Tabbar/icons';

  switch (label) {
    case FivelyTab.Favorites:
      // iconPath = "/heart-icon/inactive.png"
      return require(`${path}/heart-icon/inactive.png`);

    case FivelyTab.Bag:
      return require(`${path}/shopping-bag-icon/inactive.png`);

    case FivelyTab.Home:
      return require(`${path}/home-icon/inactive.png`);

    case FivelyTab.Profile:
      return require(`${path}/profile-icon/inactive.png`);

    case FivelyTab.Shop:
      return require(`${path}/shop-icon/inactive.png`);
    default:
      return require(`${path}/shop-icon/inactive.png`);
  }
};

export function MainTabView(): React.JSX.Element {
  return (
    // <View style={{flex: 1, backgroundColor: 'transparent', borderTopRightRadius: 20}}>
    <MainTabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          borderTopRightRadius: 50,
          borderTopLeftRadius: 50,
          backgroundColor: 'yellow',
          position: 'absolute',
        },
      }}
      initialRouteName="HomeStack"
      tabBar={props => {
        return <MyTabBar {...props} />;
      }}>
      <MainTabs.Screen name="HomeStack" component={HomeStack} />
      <MainTabs.Screen name="ShopStack" component={ShopStack} />
      <MainTabs.Screen name="Bag" component={BagStack} />
      <MainTabs.Screen name="Favorites" component={Favorites} />
      <MainTabs.Screen name="Profile" component={Profile} />
    </MainTabs.Navigator>
    // </View>
  );
}

type TabItemProps = {
  label: string
  isFocused: boolean
  theme: FivelyTheme
}
const TabItem = (props: TabItemProps)=>{

  const {isFocused, theme, label} = props

  return (
  <YStack
  // style={{backgroundColor: theme.colors.sale}}
  gap={2}>
    {
      label === "Home" ? (
        <HomeIcon style={{width: 30, aspectRatio: 1}} color={isFocused ? theme.colors.sale: theme.colors.gray} />

        ): label === "Bag" ? (
            <BagIcon style={{width: 30, aspectRatio: 1}} color={isFocused ? theme.colors.sale: theme.colors.gray} />
        ) : (
          <Image
          source={imgPathForLabel(label)}
          style={{width: 30, aspectRatio: 1.0}}
        />
        )
      
    }
 

  <Text
    style={[
      {
        textAlign: 'center',
      },
      theme.typography.helper,
      {fontSize: 10},
    ]}>
    {label}
  </Text>
</YStack>
  )
}

const NavigationStack = createNativeStackNavigator<ContentViewStackParamList>()

 export function ContentView(): React.JSX.Element {
  
    return (
       <NavigationStack.Navigator>
         <NavigationStack.Screen name="MainTabView" component={MainTabView} />
         <NavigationStack.Screen  options={{presentation: 'fullScreenModal'}}  name="Details" component={Details} />
       </NavigationStack.Navigator>
    )
 }