/**
 * AfriRiders
 * 
 * A full-featured food delivery app for iOS and Android
 * Developed by Tinotenda Happy Biningu
 * From Midleinc Technologies
 * 
 * @format
 */

import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {StatusBar, useColorScheme} from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import {ThemeProvider, useTheme} from './src/theme/ThemeContext';

const AppContent = () => {
  const {isDarkMode} = useTheme();
  const scheme = useColorScheme();

  return (
    <>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#18191A' : '#EFF0F0'}
      />
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;

