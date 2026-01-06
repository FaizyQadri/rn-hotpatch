import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';
import { init } from 'react-native-reactnativeotaupdater';
import MyOTAUpdateProvider from './src/MyOTAUpdateProvider';

init(new MyOTAUpdateProvider());
AppRegistry.registerComponent(appName, () => App);
