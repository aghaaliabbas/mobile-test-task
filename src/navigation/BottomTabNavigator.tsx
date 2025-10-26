import React from 'react';
import {Text} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {IPDetectionScreen, DetailsScreen, MarketScreen, ProfileScreen} from '../screens';
import {BottomTabParamList} from '../types';
import { DashboardStack } from './DashboardStack';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#4A5FBF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        headerStyle: {
          backgroundColor: '#4A5FBF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },
      }}>
      <Tab.Screen
        name="Dashboard"
        component={DashboardStack}
        options={{
          headerShown:false,
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({color}) => (
            <TabIcon name="📊" color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="MarketData"
        component={MarketScreen}
        options={{
          title: 'Market Data',
          tabBarLabel: 'Market Data',
          tabBarIcon: ({color}) => (
            <TabIcon name="📈" color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarLabel: 'Profile',
          tabBarIcon: ({color}) => (
            <TabIcon name="👤" color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Simple emoji icon component
const TabIcon: React.FC<{name: string; color: string}> = ({name}) => {
  return <Text style={{fontSize: 24}}>{name}</Text>;
};

