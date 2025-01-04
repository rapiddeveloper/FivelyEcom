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
    Shop: undefined,
    Bag: undefined,
    Favorites: undefined,
    Profile: undefined

}

export type MainStackParamList = {
    MainTabView: undefined
    Login: undefined
    ForgotPassword: undefined
}

//export type NavigationStackScreenProps<T extends keyof MainStackParamList> = NativeStackScreenProps<MainStackParamList, T>
export type NavigationStackScreenProps<T extends keyof MainStackParamList> = NativeStackScreenProps<MainStackParamList, T>