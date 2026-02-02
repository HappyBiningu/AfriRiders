import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const RestaurantScreen = ({route, navigation}) => {
  const theme = useTheme();
  const {restaurant} = route.params || {
    restaurant: {
      id: 1,
      name: "Sergio's Pizza",
      category: 'Italian',
      rating: 4.7,
      deliveryTime: 30,
      distance: 5,
      image: require('../../../assets/images/restaurant.png'),
    },
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    headerImage: {
      width: '100%',
      height: 250,
    },
    backButton: {
      position: 'absolute',
      top: 40,
      left: 16,
      backgroundColor: 'rgba(0,0,0,0.5)',
      borderRadius: 20,
      padding: 8,
    },
    content: {
      flex: 1,
    },
    restaurantInfo: {
      backgroundColor: theme.colors.backgroundSecondary,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
    },
    restaurantName: {
      fontFamily: theme.typography.bold,
      fontSize: 16,
      color: theme.colors.text,
      textAlign: 'center',
    },
    restaurantCategory: {
      fontSize: 10,
      textAlign: 'center',
      color: theme.colors.textSecondary,
    },
    restaurantDetails: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: theme.spacing.sm,
    },
    detailText: {
      fontSize: 10,
      color: theme.colors.rating,
      marginHorizontal: theme.spacing.sm,
    },
    menuContainer: {
      backgroundColor: theme.colors.background,
      padding: theme.spacing.md,
    },
    menuTab: {
      borderWidth: 0.3,
      borderColor: theme.colors.border,
      color: theme.colors.border,
      backgroundColor: 'transparent',
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.xs,
      margin: theme.spacing.xs,
      fontFamily: theme.typography.regular,
      fontSize: 8,
      textAlign: 'center',
    },
    menuTabActive: {
      backgroundColor: theme.colors.primary,
      color: theme.colors.white,
      borderColor: theme.colors.primary,
    },
    dishPreview: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      margin: theme.spacing.sm,
      overflow: 'hidden',
    },
    dishImage: {
      width: '100%',
      height: 150,
    },
    dishInfo: {
      padding: theme.spacing.md,
    },
    dishName: {
      fontFamily: theme.typography.bold,
      fontSize: 10,
      color: theme.colors.text,
      textAlign: 'center',
    },
    dishDescription: {
      fontSize: 8,
      textAlign: 'center',
      color: theme.colors.textSecondary,
    },
    dishPrice: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.primary,
      textAlign: 'center',
      marginTop: theme.spacing.xs,
    },
  });

  const menuCategories = ['Pizzas', 'Pastas', 'Desserts', 'Drinks'];
  const dishes = [
    {
      id: 1,
      name: 'Neapolitan Pizza',
      description: 'Large pizza',
      price: 4.60,
      image: require('../../../assets/images/pizza-image.jpg'),
    },
  ];

  return (
    <View style={styles.container}>
      <Image source={restaurant.image} style={styles.headerImage} />
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Text style={{color: 'white', fontSize: 16}}>←</Text>
      </TouchableOpacity>

      <ScrollView style={styles.content}>
        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
          <Text style={styles.restaurantCategory}>{restaurant.category}</Text>
          <View style={styles.restaurantDetails}>
            <Text style={styles.detailText}>⭐ {restaurant.rating}</Text>
            <Text style={styles.detailText}>🕐 {restaurant.deliveryTime} min</Text>
            <Text style={styles.detailText}>📍 {restaurant.distance} km</Text>
          </View>
        </View>

        <View style={styles.menuContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {menuCategories.map((category, index) => (
              <TouchableOpacity key={index}>
                <Text style={[styles.menuTab, index === 0 && styles.menuTabActive]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {dishes.map(dish => (
            <TouchableOpacity
              key={dish.id}
              style={styles.dishPreview}
              onPress={() => navigation.navigate('Dish', {dish})}>
              <Image source={dish.image} style={styles.dishImage} />
              <View style={styles.dishInfo}>
                <Text style={styles.dishName}>{dish.name}</Text>
                <Text style={styles.dishDescription}>{dish.description}</Text>
                <Text style={styles.dishPrice}>${dish.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default RestaurantScreen;

