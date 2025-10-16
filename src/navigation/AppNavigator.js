import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import SymptomScreen from '../screens/SymptomScreen';
import QuoteScreen from '../screens/QuoteScreen';
import ConfirmationScreen from '../screens/ConfirmationScreen';
import ServicesScreen from '../screens/ServicesScreen';
import SplashScreen from '../screens/SplashScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Services" component={ServicesScreen} />
      <Stack.Screen name="Symptoms" component={SymptomScreen} />
      <Stack.Screen name="QuoteRequest" component={QuoteScreen} />
      <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
    </Stack.Navigator>
  );
}
