import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';
import './global.css';
import { Home } from 'Home';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ExplorerScreen } from 'account';
import { RootStack } from 'components/Navigator';
import { TokenInfo } from 'Info';
const Stack = createNativeStackNavigator();
import "react-native-get-random-values";
import { Platform } from "react-native";
import { Buffer } from "buffer";
global.Buffer = global.Buffer || Buffer;

export default async function App() {

    if (Platform.OS === "web") {
    const provider = (window as any)?.solana;

    if (provider?.isPhantom) {
      await provider.connect();
      console.log("Connected:", provider.publicKey.toString());
    } else {
      alert("Install Phantom wallet");
    }
  }


  return (
    <>
    <NavigationContainer>
      <Stack.Screen
      name='info'
      component={TokenInfo}
      options={{headerShown:false}}
      />


     <RootStack />
     </NavigationContainer>
    </>
  );
}
