import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import {useTheme} from '../../theme/ThemeContext';
import HomeScreen from '../Home/HomeScreen';
import FavoritesScreen from '../Favorites/FavoritesScreen';
import OrdersScreen from '../Orders/OrdersScreen';
import ProfileScreen from '../Profile/ProfileScreen';
import RestaurantScreen from '../Restaurant/RestaurantScreen';
import DishScreen from '../Dish/DishScreen';
import OrderScreen from '../Order/OrderScreen';
import SearchScreen from '../Search/SearchScreen';
import FilterScreen from '../Filter/FilterScreen';
import EditProfileScreen from '../Profile/EditProfileScreen';
import EditAddressesScreen from '../Profile/EditAddressesScreen';
import EditCreditCardsScreen from '../Profile/EditCreditCardsScreen';
import AddCreditCardScreen from '../Profile/AddCreditCardScreen';
import EditPaymentScreen from '../Profile/EditPaymentScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = ({navigation}) => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name="Restaurant" component={RestaurantScreen} />
    <Stack.Screen name="Dish" component={DishScreen} />
    <Stack.Screen name="Order" component={OrderScreen} />
    <Stack.Screen name="Search" component={SearchScreen} />
    <Stack.Screen name="Filter" component={FilterScreen} />
  </Stack.Navigator>
);

const ProfileStack = ({navigation}) => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="ProfileMain" component={ProfileScreen} />
    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
    <Stack.Screen name="EditAddresses" component={EditAddressesScreen} />
    <Stack.Screen name="EditCreditCards" component={EditCreditCardsScreen} />
    <Stack.Screen name="AddCreditCard" component={AddCreditCardScreen} />
    <Stack.Screen name="EditPayment" component={EditPaymentScreen} />
  </Stack.Navigator>
);

const MainWindowScreen = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textTertiary,
        tabBarStyle: {
          backgroundColor: theme.colors.backgroundSecondary,
          borderTopWidth: 0,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontFamily: theme.typography.regular,
        },
      }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          tabBarLabel: 'HOME',
        }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'FAVORITE',
        }}
      />
      <Tab.Screen
        name="OrdersTab"
        component={OrdersScreen}
        options={{
          tabBarLabel: 'ORDERS',
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{
          tabBarLabel: 'PROFILE',
        }}
      />
    </Tab.Navigator>
  );
};

export default MainWindowScreen;

