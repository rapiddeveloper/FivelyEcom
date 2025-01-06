import {FivelyTheme} from '../@types/FivelyTheme';

// theme.js
// store these in a const since the line height is a percentage of it
const headline2FontSize = 24;
const descriptionFontSize = 14;

export const lightTheme: FivelyTheme = {
  colors: {
    primary: '#6200ee',
    background: '#F9F9F9',
    text: '#000000',
    border: '#cccccc',
    black: '#222222',
    gray: '#9B9B9B',
    white: '#fff',
    error: '#F01F0E',
    success: '#2AA952',
    sale: '#DB3022',
  },
  spacing: {
    small: 8,
    medium: 16,
    large: 24,
  },
  typography: {
    largeHeadline: {
      fontSize: 48,
      fontFamily: 'Metropolis-Black',
      //fontFamily: 'Rubik-Black',

      //fontWeight: 'bold',
    },
    headline: {
      fontSize: 34,
      fontFamily: 'Metropolis-Bold',
    },
    headline2: {
      fontSize: headline2FontSize,
      //fontFamily: 'Rubik-SemiBold',
      fontFamily: 'Metropolis-Medium',
      lineHeight: Math.round(1.2 * headline2FontSize),
    },
    headline3: {
      fontSize: 10,
      fontFamily: 'Metropolis-SemiBold',
      lineHeight: 22,
    },
    subheads: {
      fontSize: 16,
      fontFamily: 'Metropolis-SemiBold',
    },
    text: {
      fontSize: 16,
      fontFamily: 'Metropolis-Regular',
    },
    descriptiveItem: {
      fontSize: 14,
      fontFamily: 'Metropolis-Regular',
      lineHeight: 20,
    },
    description: {
      fontSize: descriptionFontSize,
      fontFamily: 'Metropolis-Regular',
      lineHeight: Math.round(1.5 * descriptionFontSize),
    },
    helper: {
      fontSize: 11,
      fontFamily: 'Metropolis-Regular',
      // fontWeight: '400',
      color: '#9B9B9B',
    },
  },
};

export const darkTheme = {
  colors: {
    primary: '#bb86fc',
    background: '#121212',
    text: '#ffffff',
    border: '#333333',
  },
  spacing: {
    small: 8,
    medium: 16,
    large: 24,
  },
  typography: {
    heading: {
      fontSize: 24,
      fontWeight: 'bold',
    },
    body: {
      fontSize: 16,
    },
  },
};
