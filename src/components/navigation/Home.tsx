import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Text} from 'react-native';
import {useFivelyTheme} from '../../providers/fivelyThemeProvider';

const HomeStack = createNativeStackNavigator();

function HomeMain() {
  const {theme} = useFivelyTheme();
  return (
    <Text style={theme.typography.headline2}>Home Main</Text>
  );
}

function Home(): React.JSX.Element {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="HomeMain" component={HomeMain} />
    </HomeStack.Navigator>
  );
}

export default Home;
