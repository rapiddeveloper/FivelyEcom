import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text } from "react-native";

const FavoritesStack = createNativeStackNavigator()

function FavoritesMain() {
    return (
        <Text>Favorites Main</Text>
    )
}

function Favorites(): React.JSX.Element {
    
    return (
        <FavoritesStack.Navigator>
            <FavoritesStack.Screen name="FavoritesMain" component={FavoritesMain} />
        </FavoritesStack.Navigator>
    )
}

export default Favorites