import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Text} from 'react-native';
import {useFivelyTheme} from '../../providers/fivelyThemeProvider';
import Home from '../../views/home';

const Stack = createNativeStackNavigator();

function HomeStack(): React.JSX.Element {
  return (
    <Stack.Navigator>
      <Stack.Screen options={{
        headerShown: false
      }} name="Home" component={Home} />
    </Stack.Navigator>
  );
}

export default HomeStack;
