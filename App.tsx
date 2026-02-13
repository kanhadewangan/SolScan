import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';
import './global.css';
import { Home } from 'Home';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Account } from 'account';
import { RootStack } from 'components/Navigator';
import { TokenInfo } from 'Info';
const Stack = createNativeStackNavigator();

export default function App() {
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
