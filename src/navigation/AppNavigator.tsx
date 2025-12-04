import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { HomeScreen } from '../screens/HomeScreen';
import { AllTasksScreen } from '../screens/AllTasksScreen';
import { RoomsScreen } from '../screens/RoomsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { AddTaskScreen } from '../screens/AddTaskScreen';
import { AddRoomScreen } from '../screens/AddRoomScreen';
import { RoomDetailScreen } from '../screens/RoomDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TasksStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="AllTasksList"
        component={AllTasksScreen}
        options={{ title: 'All Tasks' }}
      />
      <Stack.Screen
        name="AddTask"
        component={AddTaskScreen}
        options={{
          presentation: 'modal',
          title: 'Add Task',
        }}
      />
    </Stack.Navigator>
  );
};

const RoomsStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="RoomsList"
        component={RoomsScreen}
        options={{ title: 'Rooms' }}
      />
      <Stack.Screen
        name="RoomDetail"
        component={RoomDetailScreen}
        options={({ route }: any) => ({
          title: route.params?.room?.name || 'Room',
        })}
      />
      <Stack.Screen
        name="AddRoom"
        component={AddRoomScreen}
        options={{
          presentation: 'modal',
          title: 'Add Room',
        }}
      />
    </Stack.Navigator>
  );
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#14b8a6',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerStyle: {
          backgroundColor: 'white',
          borderBottomWidth: 1,
          borderBottomColor: '#e5e7eb',
        },
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 20,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Today',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Tasks"
        component={TasksStack}
        options={{
          headerShown: false,
          title: 'All Tasks',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="checkbox" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Rooms"
        component={RoomsStack}
        options={{
          headerShown: false,
          title: 'Rooms',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
};
