import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import CategoryScreen from '../screens/CategoryScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Category" component={CategoryScreen} />
      <Tab.Screen name="Tab3">
        {() => <PlaceholderScreen label="Coming Soon" />}
      </Tab.Screen>
      <Tab.Screen name="Tab4">
        {() => <PlaceholderScreen label="Coming Soon" />}
      </Tab.Screen>
      <Tab.Screen name="Tab5">
        {() => <PlaceholderScreen label="Coming Soon" />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
