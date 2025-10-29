import {createNativeStackNavigator} from '@react-navigation/native-stack';
 
import Home from '../../views/home';
import { Text } from 'react-native';
import { HomeStackParamList } from '../../@types/Navigation';

const Stack = createNativeStackNavigator<HomeStackParamList>();

// const Details = ()=> {
//   return (
//     <Text>Details</Text>
//   )
// }

function HomeStack(): React.JSX.Element {
  return (
    <Stack.Navigator initialRouteName='Home'>
       {/* <Stack.Screen options={{
        headerShown: true
      }} name="Details" component={Details} /> */}
      <Stack.Screen options={{
        headerShown: false
      }} name="Home" component={Home} />
    </Stack.Navigator>
  );
}

export default HomeStack;
