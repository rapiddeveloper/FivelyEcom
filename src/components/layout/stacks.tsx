import { FlexStyle, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native'
import React, { PropsWithChildren } from 'react'

interface HStackProps extends PropsWithChildren {
    style?: StyleProp<ViewStyle>
    justifyContent?: FlexStyle["justifyContent"] 
    alignItems?: FlexStyle["alignItems"]
    gap: number
}

export const XStack: React.FC<HStackProps> = (props) => {

  const defaultStyle: StyleProp<ViewStyle> = { 
    flexDirection: 'row', 
    justifyContent: props.justifyContent || 'center', 
    alignItems: props.alignItems || 'center', 
    gap: props.gap 
  }

  const style =  [props.style, defaultStyle]

  return (
   <View style={style}>
      {props.children}
  </View>
  )
}

export const YStack: React.FC<HStackProps> = (props) => {

    const defaultStyle: StyleProp<ViewStyle> = { 
      flexDirection: 'column', 
      justifyContent: props.justifyContent || 'center', 
      alignItems: props.alignItems || 'center', 
      gap: props.gap 
    }
  
    const style =  [props.style, defaultStyle]
  
    return (
     <View style={style}>
        {props.children}
    </View>
    )
  }

  export const ZStack: React.FC<HStackProps> = (props) => {

    const defaultStyle: StyleProp<ViewStyle> = { 
    //   flexDirection: 'column', 
    //   justifyContent: props.justifyContent || 'center', 
    //   alignItems: props.alignItems || 'center', 
    //   gap: props.gap 
    }
  
    const style =  [props.style, defaultStyle]

    
    return (
     <View style={style}>
        {React.Children.map(props.children, (child, index)=>{
            return (
                <View style={{zIndex: index + 1}}>
                 {child}
                </View>
                
            )
        })}
    </View>
    )
  }

 
const styles = StyleSheet.create({})