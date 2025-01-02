import { FivelyTheme } from "../@types/FivelyTheme";

// theme.js
 // store these in a const since the line height is a percentage of it
 const headline2FontSize = 24 
 const descriptionFontSize = 14

 export const lightTheme: FivelyTheme = {
    colors: {
        primary: '#6200ee',
        background: '#ffffff',
        text: '#000000',
        border: '#cccccc',
        black: "#222222",
        gray: "#9B9B9B",
        white: "#fff",
        error: "#F01F0E",
        success: "#2AA952",
        sale: "#DB3022"
    },
    spacing: {
        small: 8,
        medium: 16,
        large: 24,
    },
    typography: {
        headline: {
            fontSize: 34,
            fontFamily: 'metropolis.bold',
            // fontWeight: 'bold',
        },
        headline2: {
            fontSize: headline2FontSize,
            //fontFamily: 'Rubik-SemiBold',
            fontFamily: 'metropolis.medium',

            lineHeight: Math.round(1.2 * headline2FontSize)
        },
        headline3: {
            fontSize: 10,
            fontFamily: 'metropolis.semi-bold',
            lineHeight: 22
        },
        subheads: {
            fontSize: 16,
            fontFamily: 'metropolis.semi-bold',
        },
        text: {
            fontSize: 16,
            fontFamily: 'metropolis.regular',
        },
        descriptiveItem: {
            fontSize: 14,
            fontFamily: 'metropolis.regular',
            lineHeight: 20
        },
        description: {
            fontSize: descriptionFontSize,
            fontFamily: 'metropolis.regular',
            lineHeight: Math.round(1.5 * descriptionFontSize)
        },
        helper: {
            fontSize: 11,
            fontFamily: 'metropolis.regular',
            color: '#9B9B9B'
         }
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