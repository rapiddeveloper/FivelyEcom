import { NativeStackScreenProps } from "@react-navigation/native-stack"

export enum FivelyTab {
    Home = "Home",
    Shop = "Shop", 
    Bag = "Bag",
    Favorites = "Favorites",
    Profile = "Profile"
}
export type MainTabsParamList = {
    HomeStack: undefined,
    ShopStack: undefined,
    Bag: undefined,
    Favorites: undefined,
    Profile: undefined

}

export type ContentViewStackParamList = {
    MainTabView: undefined
    Details: {
        productId: string
    }
}

export type MainStackParamList = {
    ContentView: undefined
    Login: undefined
    ForgotPassword: undefined
}

export type HomeStackParamList = {
    Home: undefined
    Details: undefined
}

//export type NavigationStackScreenProps<T extends keyof MainStackParamList> = NativeStackScreenProps<MainStackParamList, T>
export type NavigationStackScreenProps<T extends keyof MainStackParamList> = NativeStackScreenProps<MainStackParamList, T>
export type HomeStackScreenProps<T extends keyof HomeStackParamList> = NativeStackScreenProps<HomeStackParamList, T>
export type ContentViewStackScreenProps<T extends keyof ContentViewStackParamList> = NativeStackScreenProps<ContentViewStackParamList, T>