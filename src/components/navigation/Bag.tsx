import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text } from "react-native";

const BagStack = createNativeStackNavigator()

function BagMain() {
    return (
        <Text>Bag Main</Text>
    )
}

function Bag(): React.JSX.Element {
    
    return (
        <BagStack.Navigator>
            <BagStack.Screen name="BagMain" component={BagMain} />
        </BagStack.Navigator>
    )
}

export default Bag