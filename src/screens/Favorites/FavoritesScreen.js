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

const FavoritesScreen = ({navigation}) => {
  const theme = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
    },
    headerText: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      textAlign: 'center',
    },
    scrollView: {
      flex: 1,
      padding: theme.spacing.md,
    },
    favoriteItem: {
      marginBottom: theme.spacing.md,
    },
    favoriteImageContainer: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      overflow: 'hidden',
    },
    favoriteImage: {
      width: '100%',
      height: 200,
    },
    favoriteDetails: {
      padding: theme.spacing.md,
    },
    favoriteName: {
      fontFamily: theme.typography.bold,
      fontSize: 14,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    favoriteInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: theme.spacing.xs,
    },
    favoriteInfoText: {
      fontSize: 10,
      color: theme.colors.textSecondary,
      marginLeft: theme.spacing.xs,
    },
    dishesCount: {
      fontSize: 10,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginTop: theme.spacing.xs,
    },
  });

  const favorites = [
    {
      id: 1,
      name: "Sergio's Pizza",
      category: 'Italian',
      rating: 4.7,
      deliveryTime: 30,
      dishesCount: 24,
      image: require('../../../assets/images/restaurant.png'),
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Favorite Restaurants</Text>
      </View>
      <ScrollView style={styles.scrollView}>
        {favorites.length === 0 ? (
          <Text style={styles.dishesCount}>No favorite restaurants yet</Text>
        ) : (
          favorites.map(favorite => (
            <TouchableOpacity
              key={favorite.id}
              style={styles.favoriteItem}
              onPress={() => navigation.navigate('Restaurant', {restaurant: favorite})}>
              <View style={styles.favoriteImageContainer}>
                <Image source={favorite.image} style={styles.favoriteImage} />
                <View style={styles.favoriteDetails}>
                  <Text style={styles.favoriteName}>{favorite.name}</Text>
                  <View style={styles.favoriteInfo}>
                    <Text style={styles.favoriteInfoText}>⭐ {favorite.rating}</Text>
                    <Text style={styles.favoriteInfoText}>🕐 {favorite.deliveryTime} min</Text>
                  </View>
                  <Text style={styles.dishesCount}>
                    {favorite.dishesCount} dishes available
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default FavoritesScreen;

