import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ExplorerScreen } from 'account';
import { Home } from 'Home';
import { Swap } from 'Swap';
import { ArrowUpDown, House } from 'lucide-react-native/icons';
import { Bitcoin, CircleUser, Settings } from 'lucide-react-native';
import { Token } from 'Token';
import { TokenInfo } from 'Info';
import setting from 'setting';
const Tab = createBottomTabNavigator();

export function RootStack() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarStyle: {
          borderTopColor: '#f3e8ff', // Also fixed the double hash typo
          borderTopWidth: 1,
          height: 60,
        
        
        },
        tabBarActiveTintColor: '#A259FF',
        tabBarInactiveTintColor: '#888888',
        headerShown: false,
        headerStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        
        options={{
          tabBarIcon: ({ size ,color}) => <House size={size} color={color}
           />,
        }}
      />
      <Tab.Screen
        name="Token"
        component={Token}
        options={{
          tabBarIcon: ({ color, size }) => <Bitcoin color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Account"
        component={ExplorerScreen}
        options={{
          tabBarIcon:({size,color})=> <CircleUser size={size} color={color}/>
        }}
      />
      <Tab.Screen
        name="Swap"
        component={Swap}
        options={{
          tabBarIcon: ({ color, size }) => <ArrowUpDown color={color} size={size} />,
        }}

      />

<Tab.Screen name="Setting" component={setting}  
options={{
  tabBarIcon: ({ color, size }) => <Settings color={color} size={size} />,
}}
  />
      
    </Tab.Navigator>
  
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
}
