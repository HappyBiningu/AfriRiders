import React, {useState, useEffect} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Screens
import AccountScreen from '../screens/Account/AccountScreen';
import SignInScreen from '../screens/Account/SignInScreen';
import SignUpScreen from '../screens/Account/SignUpScreen';
import IntroductionScreen from '../screens/Introduction/IntroductionScreen';
import SetFirstLocationScreen from '../screens/SetFirstLocation/SetFirstLocationScreen';
import MainWindowScreen from '../screens/MainWindow/MainWindowScreen';
import HomeScreen from '../screens/Home/HomeScreen';
import FavoritesScreen from '../screens/Favorites/FavoritesScreen';
import OrdersScreen from '../screens/Orders/OrdersScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import RestaurantScreen from '../screens/Restaurant/RestaurantScreen';
import DishScreen from '../screens/Dish/DishScreen';
import OrderScreen from '../screens/Order/OrderScreen';
import SearchScreen from '../screens/Search/SearchScreen';
import FilterScreen from '../screens/Filter/FilterScreen';
import EditProfileScreen from '../screens/Profile/EditProfileScreen';
import EditAddressesScreen from '../screens/Profile/EditAddressesScreen';
import EditCreditCardsScreen from '../screens/Profile/EditCreditCardsScreen';
import AddCreditCardScreen from '../screens/Profile/AddCreditCardScreen';
import EditPaymentScreen from '../screens/Profile/EditPaymentScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#7AC943',
        tabBarInactiveTintColor: '#BDBDBD',
        tabBarStyle: {
          backgroundColor: '#242526',
          borderTopWidth: 0,
        },
      }}>
      <Tab.Screen name="HomeTab" component={HomeScreen} />
      <Tab.Screen name="FavoritesTab" component={FavoritesScreen} />
      <Tab.Screen name="OrdersTab" component={OrdersScreen} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasCompletedIntro, setHasCompletedIntro] = useState(false);
  const [hasSetLocation, setHasSetLocation] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const auth = await AsyncStorage.getItem('isAuthenticated');
      const intro = await AsyncStorage.getItem('hasCompletedIntro');
      const location = await AsyncStorage.getItem('hasSetLocation');
      
      if (auth === 'true') {
        setIsAuthenticated(true);
      }
      if (intro === 'true') {
        setHasCompletedIntro(true);
      }
      if (location === 'true') {
        setHasSetLocation(true);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    }
  };

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {backgroundColor: '#EFF0F0'},
      }}>
      {!isAuthenticated ? (
        <>
          <Stack.Screen name="Account" component={AccountScreen} />
          <Stack.Screen name="SignIn" component={SignInScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
        </>
      ) : !hasCompletedIntro ? (
        <Stack.Screen name="Introduction" component={IntroductionScreen} />
      ) : !hasSetLocation ? (
        <Stack.Screen name="SetFirstLocation" component={SetFirstLocationScreen} />
      ) : (
        <>
          <Stack.Screen name="MainWindow" component={MainWindowScreen} />
          <Stack.Screen name="Restaurant" component={RestaurantScreen} />
          <Stack.Screen name="Dish" component={DishScreen} />
          <Stack.Screen name="Order" component={OrderScreen} />
          <Stack.Screen name="Search" component={SearchScreen} />
          <Stack.Screen name="Filter" component={FilterScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="EditAddresses" component={EditAddressesScreen} />
          <Stack.Screen name="EditCreditCards" component={EditCreditCardsScreen} />
          <Stack.Screen name="AddCreditCard" component={AddCreditCardScreen} />
          <Stack.Screen name="EditPayment" component={EditPaymentScreen} />
          <Stack.Screen name="NewAddress" component={EditAddressesScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;

