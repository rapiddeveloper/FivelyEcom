import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Shop from "../../views/shop";

const Stack = createNativeStackNavigator()

const ShopStack = ()=>{

    return (
        <Stack.Navigator>
            <Stack.Screen name="Shop" component={Shop}/> 
        </Stack.Navigator>
    )
}

export default ShopStack