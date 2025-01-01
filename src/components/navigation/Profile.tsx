import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text } from "react-native";

const ProfileStack = createNativeStackNavigator()

function ProfileMain() {
    return (
        <Text>Shop Main</Text>
    )
}

function Profile(): React.JSX.Element {
    
    return (
        <ProfileStack.Navigator>
            <ProfileStack.Screen name="ProfileMain" component={ProfileMain} />
        </ProfileStack.Navigator>
    )
}

export default Profile