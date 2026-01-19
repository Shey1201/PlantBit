import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../screens/HomeScreen';
import { AddPlantScreen } from '../screens/AddPlantScreen';
import { CameraScreen } from '../screens/CameraScreen';
import { DiaryScreen } from '../screens/DiaryScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

const Stack = createStackNavigator();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      {/* @ts-ignore */}
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: '#F9F9F9' }
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen 
            name="AddPlant" 
            component={AddPlantScreen} 
            options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Camera" component={CameraScreen} />
        <Stack.Screen 
            name="Diary" 
            component={DiaryScreen} 
            options={{ 
                presentation: 'modal',
                cardStyleInterpolator: ({ current: { progress } }) => ({
                    cardStyle: {
                        opacity: progress,
                        transform: [
                            {
                                translateY: progress.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [1000, 0], // Slide up from bottom
                                }),
                            },
                        ],
                    },
                }),
            }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
