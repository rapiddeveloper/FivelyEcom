import {
    BoxShadowValue,
  ColorValue,
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  
  ViewStyle,
} from 'react-native';
import React from 'react';
import {YStack} from '../layout/stacks';
import { FivelyTheme } from '../../@types/FivelyTheme';

type FavoriteButtonProps = {
  onPress: () => void;
  source: ImageSourcePropType | undefined;
  style: StyleProp<ViewStyle>
  theme?: FivelyTheme
};

const FavoriteButton = (props: FavoriteButtonProps) => {

    const boxShadowValue: BoxShadowValue[] = [{offsetX: 0, offsetY: 4, blurRadius: 4, spreadDistance: 0, color: 'rgba(0, 0, 0, 0.08)'}]
    const backgroundColor: ColorValue = props.theme?.colors.white ?? 'white'
  
  return (
    <Pressable
      style={(state)=>([styles.button, props.style, {backgroundColor: state.pressed ? 'rgba(255, 255, 255, 0.08)' : backgroundColor , boxShadow: boxShadowValue}])}>
      <Image source={props.source} style={styles.icon} />
    </Pressable>
  );
};

export default FavoriteButton;

const styles = StyleSheet.create({
    icon: {
        width: 13,
        height: 12
    },
    button: {
        width: 36,
        height: 36,
        backgroundColor: 'red',
       
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
      }
});
