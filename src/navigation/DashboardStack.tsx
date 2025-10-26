import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { DetailsScreen, IPDetectionScreen } from '../screens';

// Define your stack param list type
export type DashboardStackParamList = {
  Dashboard: undefined;
  Details: undefined;
};

const Stack = createNativeStackNavigator<DashboardStackParamList>();

export const DashboardStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#4A5FBF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },
      }}
      >
      <Stack.Screen
        name="Dashboard"
        component={IPDetectionScreen}
        options={{ 
             title: 'Dashboard'
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Details' }}
      />
    </Stack.Navigator>
  );
};

