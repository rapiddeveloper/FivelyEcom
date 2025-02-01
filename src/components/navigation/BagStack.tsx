import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text } from "react-native";
import Bag from "../../views/bag";

const Stack = createNativeStackNavigator()

 

function BagStack(): React.JSX.Element {
    
    return (
        <Stack.Navigator>
            <Stack.Screen options={{headerShown: false}} name="BagMain" component={Bag} />
        </Stack.Navigator>
    )
}

export default BagStack