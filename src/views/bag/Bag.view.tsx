// Generated with util/create-view.js
import React from 'react';
import {Text, View} from 'react-native';

import { BagViewProps } from './Bag.types';
import  styles  from './Bag.styles';
import { YStack } from '../../components/layout/stacks';

import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();

function MyDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
    </Drawer.Navigator>
  );
}

const HomeScreen: React.FC<BagViewProps> = (props) => {

  return (
    <YStack style={{flex: 1}} gap={0}>
      <Text>Home Screen</Text>
    </YStack>
  )
};

const ProfileScreen: React.FC<BagViewProps> = (props) => {

  return (
    <YStack style={{flex: 1}} gap={0}>
      <Text>Profile Screen</Text>
    </YStack>
  )
};

const BagView: React.FC<BagViewProps> = (props) => {

  return (
    // <YStack style={{flex: 1}} gap={0}>
      <MyDrawer />
    // </YStack>
  )
};

export default BagView;
