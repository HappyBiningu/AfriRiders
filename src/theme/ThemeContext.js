import React, {createContext, useContext, useState, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({children}) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('darkMode');
      if (savedTheme !== null) {
        setIsDarkMode(JSON.parse(savedTheme));
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    }
  };

  const toggleTheme = async () => {
    try {
      const newTheme = !isDarkMode;
      setIsDarkMode(newTheme);
      await AsyncStorage.setItem('darkMode', JSON.stringify(newTheme));
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const theme = {
    colors: {
      primary: '#7AC943',
      primaryLight: '#9bdf6c',
      primaryDark: '#a0df74',
      background: isDarkMode ? '#18191A' : '#EFF0F0',
      backgroundSecondary: isDarkMode ? '#242526' : '#FFFFFF',
      backgroundTertiary: isDarkMode ? '#3A3B3C' : '#F4F5F5',
      text: isDarkMode ? '#E4E6EA' : '#000000',
      textSecondary: isDarkMode ? '#B1B3B7' : '#989898',
      textTertiary: isDarkMode ? '#B1B3B7' : '#BDBDBD',
      border: isDarkMode ? '#3A3B3C' : '#DBDFDF',
      borderLight: isDarkMode ? '#3A3B3C' : '#e4e7e7',
      white: '#FFFFFF',
      black: '#000000',
      error: '#FF0000',
      rating: '#2680eb',
    },
    spacing: {
      xs: 4,
      sm: 8,
      md: 12,
      lg: 16,
      xl: 20,
      xxl: 24,
    },
    borderRadius: {
      sm: 4,
      md: 8,
      lg: 12,
      xl: 16,
    },
    typography: {
      regular: 'System',
      bold: 'System',
    },
    isDarkMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

