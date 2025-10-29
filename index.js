/**
 * @format
 */
import './gesture-handler';

if (__DEV__) {
    require("./ReactotronConfig");
}

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';

import 'react-native-url-polyfill/auto';


AppRegistry.registerComponent(appName, () => App);
