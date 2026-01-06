import { View, Text } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import Splash from './src/screens/Splash';
import Welcome from './src/screens/Welcome';
import Login from './src/screens/Login';
import Signup from './src/screens/Signup';
import Otp from './src/screens/Otp';
import Dashboard from './src/screens/Dashboard';
import Userinfo from './src/screens/Userinfo';
import Chat from './src/screens/Chat';

const App = () => {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Welcome" component={Welcome} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="Otp" component={Otp} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="Userinfo" component={Userinfo}
          options={{
            headerShown: true,
            title: 'Profile',
            headerTitleStyle: {
              fontSize: 20,
              fontWeight: 'bold',
              color: "#5170FF"
            },
            headerStyle: {
              height: 100,
            },
          }}
        />
      <Stack.Screen name="Chat" component={Chat} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
