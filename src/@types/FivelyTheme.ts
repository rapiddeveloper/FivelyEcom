import { StyleProp, TextStyle } from "react-native";

export type FivelyTheme = {
  colors: {
    primary: string;
    background: string;
    text: string;
    border: string;
    black: string
    gray: string
    white: string 
    error: string
    success: string 
    sale: string

  };
  spacing: {
    small: number;
    medium: number;
    
    large: number;
  };
  typography: {
    largeHeadline: StyleProp<TextStyle> 
    headline: StyleProp<TextStyle> 
    headline2: StyleProp<TextStyle> 
    headline3: StyleProp<TextStyle> 
    subheads: StyleProp<TextStyle> 
    text: StyleProp<TextStyle> 
    descriptiveItem: StyleProp<TextStyle> 
    description: StyleProp<TextStyle> 
    helper: StyleProp<TextStyle> 

    // {
    //   fontSize: number;
    //   fontWeight?: string;
    //   fontFamily: string
    // };
    
  };
};
