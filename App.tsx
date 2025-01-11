/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import './gesture-handler';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React, {useEffect} from 'react';
import type {PropsWithChildren} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';
import MainTabView from './src/components/navigation/AppRootStack';
import {NavigationContainer} from '@react-navigation/native';
import HomeStack from './src/components/navigation/HomeStack';
import {MyTheme} from './src/theme/fively';
import {lightTheme} from './src/theme/lightTheme';
import {
  FivelyThemeProvider,
  useFivelyTheme,
} from './src/providers/fivelyThemeProvider';
import Login from './src/views/login';
import {MainStackParamList} from './src/@types/Navigation';
import ForgotPassword from './src/views/forgotpassword';
import {useAccountStore} from './src/stores/AccountStore';
import {useShallow} from 'zustand/shallow';

type SectionProps = PropsWithChildren<{
  title: string;
}>;

function Section({children, title}: SectionProps): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <View style={styles.sectionContainer}>
      <Text
        style={[
          styles.sectionTitle,
          {
            color: isDarkMode ? Colors.white : Colors.black,
          },
        ]}>
        {title}
      </Text>
      <Text
        style={[
          styles.sectionDescription,
          {
            color: isDarkMode ? Colors.light : Colors.dark,
          },
        ]}>
        {children}
      </Text>
    </View>
  );
}

const NavigationStack = createNativeStackNavigator<MainStackParamList>();

function App(): React.JSX.Element {
  const {theme} = useFivelyTheme();
  const isDarkMode = useColorScheme() === 'dark';

  const {profile, loadProfile} = useAccountStore(
    useShallow(store => ({
      loadProfile: store.loadProfile,
      profile: store.profile,
      // isSignedIn: store.isSignedIn
    })),
  );

  const isSignedIn = (() => {
    return profile !== null;
  })();

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : theme.colors.background,
  };

  useEffect(() => {
    (async () => {
      loadProfile();
    })();
  }, []);

  console.log(profile);

  return (
    <NavigationContainer theme={MyTheme}>
      <FivelyThemeProvider theme={lightTheme}>
        <SafeAreaView style={[backgroundStyle, {flex: 1}]}>
          <StatusBar
            barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            backgroundColor={backgroundStyle.backgroundColor}
          />

          <NavigationStack.Navigator
            initialRouteName={isSignedIn ? 'MainTabView' : 'Login'}
            screenOptions={{headerShown: false}}>
            {isSignedIn ? (
              <NavigationStack.Screen
                name="MainTabView"
                component={MainTabView}
              />
            ) : (
              <>
                <NavigationStack.Screen
                  options={{
                    headerShown: true,
                    headerLargeTitle: true,
                    headerTitleStyle: {
                      fontSize: 34,
                      fontFamily: 'metropolis.bold',
                    },
                    headerStyle: {
                      backgroundColor: theme.colors.background,
                    },
                  }}
                  name="Login"
                  component={Login}
                />
                <NavigationStack.Screen
                  options={{
                    headerShown: true,
                    headerLargeTitle: true,
                    headerTitleStyle: {
                      fontSize: 34,
                      fontFamily: 'metropolis.bold',
                    },
                    headerStyle: {
                      backgroundColor: theme.colors.background,
                    },
                  }}
                  name="ForgotPassword"
                  component={ForgotPassword}
                />
              </>
            )}
          </NavigationStack.Navigator>
          {/* <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={backgroundStyle}>
        <Header />
        <View
          style={{
            backgroundColor: isDarkMode ? Colors.black : Colors.white,
          }}>
          <Section title="Step One">
            Edit <Text style={styles.highlight}>App.tsx</Text> to change this
            screen and then come back to see your edits.
          </Section>
          <Section title="See Your Changes">
            <ReloadInstructions />
          </Section>
          <Section title="Debug">
            <DebugInstructions />
          </Section>
          <Section title="Learn More">
            Read the docs to discover what to do next:
          </Section>
          <LearnMoreLinks />
        </View>
      </ScrollView> */}
        </SafeAreaView>
      </FivelyThemeProvider>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
