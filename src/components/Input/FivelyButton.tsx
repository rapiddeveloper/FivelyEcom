import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native'
import React, { PropsWithChildren } from 'react'
import { useFivelyTheme } from '../../providers/fivelyThemeProvider'

type FivelyButtonProps  = PropsWithChildren<{
    style?: StyleProp<ViewStyle>
     action: ()=>void
}>

const FivelyButton = (props: FivelyButtonProps) => {

    const {theme} = useFivelyTheme()
   return (
    <Pressable  style={({ pressed }) => [styles.button,  {backgroundColor: theme.colors.sale}, props.style , pressed && styles.pressed]} onPress={() => props.action()}>
           {props.children}
       </Pressable>
  )
}

export default FivelyButton

const styles = StyleSheet.create({
    button: {
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 25
        
    },
    pressed: {
        backgroundColor: 'red'
    }
})