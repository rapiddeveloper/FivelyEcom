import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text } from "react-native";

const ShopStack = createNativeStackNavigator()

function ShopMain() {
    return (
        <Text>Shop Main</Text>
    )
}

function Shop(): React.JSX.Element {
    
    return (
        <ShopStack.Navigator>
            <ShopStack.Screen name="HomeMain" component={ShopMain} />
        </ShopStack.Navigator>
    )
}

export default Shop