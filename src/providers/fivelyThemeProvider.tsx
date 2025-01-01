import { createContext, PropsWithChildren, useContext } from "react";
import { FivelyTheme } from "../@types/FivelyTheme";
import { lightTheme } from "../theme/lightTheme";

const FivelyThemeContext = createContext<{theme: FivelyTheme}>({theme: lightTheme})

interface FivelyThemeProviderProps extends PropsWithChildren {
    theme: FivelyTheme
}

export const FivelyThemeProvider = (props: FivelyThemeProviderProps) => {

    return (
        <FivelyThemeContext.Provider value={{theme: props.theme}}>
            {props.children}
        </FivelyThemeContext.Provider>
    )
}

export  const useFivelyTheme = () => useContext(FivelyThemeContext)