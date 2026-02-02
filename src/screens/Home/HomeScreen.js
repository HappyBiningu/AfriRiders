import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  ImageBackground,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = ({navigation}) => {
  const theme = useTheme();
  const [userAddress, setUserAddress] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadUserAddress();
  }, []);

  const loadUserAddress = async () => {
    try {
      const address = await AsyncStorage.getItem('userAddress');
      if (address) {
        setUserAddress(address);
      }
    } catch (error) {
      console.error('Error loading address:', error);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 0 && hour <= 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getBackgroundImage = () => {
    const hour = new Date().getHours();
    if (hour >= 0 && hour <= 12) {
      return require('../../../assets/images/morning.png');
    }
    if (hour < 18) {
      return require('../../../assets/images/afternoon.png');
    }
    return require('../../../assets/images/evening.png');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollView: {
      flex: 1,
    },
    topView: {
      height: 300,
      justifyContent: 'center',
      alignItems: 'center',
    },
    backgroundImage: {
      width: '100%',
      height: '100%',
      position: 'absolute',
    },
    welcomeText: {
      fontSize: 16,
      fontFamily: theme.typography.regular,
      color: theme.colors.white,
      textAlign: 'center',
    },
    welcomeTextBold: {
      fontSize: 20,
      fontFamily: theme.typography.bold,
      color: theme.colors.white,
      textAlign: 'center',
    },
    searchContainer: {
      flexDirection: 'row',
      padding: theme.spacing.sm,
      marginHorizontal: theme.spacing.sm,
    },
    searchField: {
      flex: 1,
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.sm,
      padding: theme.spacing.md,
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.text,
    },
    filterButton: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginLeft: theme.spacing.sm,
      justifyContent: 'center',
      alignItems: 'center',
    },
    deliverToContainer: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      margin: theme.spacing.md,
      padding: theme.spacing.md,
    },
    deliverToHeader: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      textAlign: 'center',
    },
    deliverToLabel: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
    categoryContainer: {
      backgroundColor: theme.colors.backgroundTertiary,
      paddingVertical: theme.spacing.md,
    },
    categoryHeader: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      padding: theme.spacing.md,
    },
    categoryScroll: {
      flexDirection: 'row',
      paddingHorizontal: theme.spacing.sm,
    },
    categoryItem: {
      alignItems: 'center',
      margin: theme.spacing.sm,
      padding: theme.spacing.sm,
    },
    categoryIcon: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: theme.colors.backgroundSecondary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: theme.spacing.xs,
    },
    categoryName: {
      fontFamily: theme.typography.regular,
      fontSize: 10,
      color: theme.colors.text,
      textAlign: 'center',
    },
    sectionHeader: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      padding: theme.spacing.md,
    },
    restaurantPreview: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      margin: theme.spacing.sm,
      overflow: 'hidden',
    },
    restaurantImage: {
      width: '100%',
      height: 150,
    },
    restaurantDetails: {
      padding: theme.spacing.md,
    },
    restaurantName: {
      fontFamily: theme.typography.bold,
      fontSize: 14,
      color: theme.colors.text,
      textAlign: 'center',
    },
    restaurantCategory: {
      fontSize: 10,
      textAlign: 'center',
      color: theme.colors.textSecondary,
    },
    restaurantInfo: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: theme.spacing.xs,
    },
    restaurantInfoText: {
      fontSize: 8,
      color: theme.colors.textSecondary,
      marginHorizontal: theme.spacing.xs,
    },
    exploreButton: {
      color: theme.colors.primary,
      fontFamily: theme.typography.bold,
      fontSize: 10,
      padding: theme.spacing.sm,
      textAlign: 'center',
    },
  });

  const categories = [
    {name: 'All', icon: 'all-icon.png'},
    {name: 'Pizza', icon: 'pizza-icon.png'},
    {name: 'Rice', icon: 'rice-icon.png'},
    {name: 'Chicken', icon: 'chicken-icon.png'},
    {name: 'Steak', icon: 'steak-icon.png'},
    {name: 'Kebab', icon: 'kebab-icon.png'},
    {name: 'Donut', icon: 'donut-icon.png'},
    {name: 'Meal', icon: 'meal-icon.png'},
  ];

  const restaurants = [
    {
      id: 1,
      name: "Sergio's Pizza",
      category: 'Italian',
      rating: 4.7,
      deliveryTime: 30,
      distance: 5,
      image: require('../../../assets/images/restaurant.png'),
    },
    {
      id: 2,
      name: "Sergio's Pizza",
      category: 'Italian',
      rating: 4.7,
      deliveryTime: 30,
      distance: 5,
      image: require('../../../assets/images/restaurant.png'),
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.topView}>
          <ImageBackground
            source={getBackgroundImage()}
            style={styles.backgroundImage}
            resizeMode="cover">
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
              <Text style={styles.welcomeText}>{getGreeting()}</Text>
              <Text style={styles.welcomeTextBold}>Tinotenda</Text>
            </View>
          </ImageBackground>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchField}
            placeholder="Search for food, restaurants..."
            placeholderTextColor={theme.colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={() => navigation.navigate('Search', {query: searchQuery})}
          />
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => navigation.navigate('Filter')}>
            <Image
              source={require('../../../assets/images/filter-button.png')}
              style={{width: 20, height: 20}}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.deliverToContainer}>
          <TouchableOpacity onPress={() => {
            // Navigate to profile tab first, then to EditAddresses
            navigation.getParent()?.navigate('ProfileTab', {screen: 'EditAddresses'});
          }}>
            <Text style={styles.deliverToHeader}>DELIVER TO</Text>
            <Text style={styles.deliverToLabel}>
              {userAddress || 'Set your delivery address'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.categoryContainer}>
          <Text style={styles.categoryHeader}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}>
            {categories.map((category, index) => (
              <TouchableOpacity key={index} style={styles.categoryItem}>
                <View style={styles.categoryIcon}>
                  <Image
                    source={require('../../../assets/images/category-icons/all-icon.png')}
                    style={{width: 30, height: 30}}
                  />
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <Text style={styles.sectionHeader}>Popular Restaurants</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {restaurants.map(restaurant => (
            <TouchableOpacity
              key={restaurant.id}
              style={styles.restaurantPreview}
              onPress={() => navigation.navigate('Restaurant', {restaurant})}>
              <Image source={restaurant.image} style={styles.restaurantImage} />
              <View style={styles.restaurantDetails}>
                <Text style={styles.restaurantName}>{restaurant.name}</Text>
                <Text style={styles.restaurantCategory}>{restaurant.category}</Text>
                <View style={styles.restaurantInfo}>
                  <Text style={styles.restaurantInfoText}>
                    ⭐ {restaurant.rating}
                  </Text>
                  <Text style={styles.restaurantInfoText}>
                    🕐 {restaurant.deliveryTime} min
                  </Text>
                  <Text style={styles.restaurantInfoText}>
                    📍 {restaurant.distance} km
                  </Text>
                </View>
                <TouchableOpacity>
                  <Text style={styles.exploreButton}>Explore →</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionHeader}>Recommended</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {restaurants.map(restaurant => (
            <TouchableOpacity
              key={restaurant.id}
              style={styles.restaurantPreview}
              onPress={() => navigation.navigate('Restaurant', {restaurant})}>
              <Image source={restaurant.image} style={styles.restaurantImage} />
              <View style={styles.restaurantDetails}>
                <Text style={styles.restaurantName}>{restaurant.name}</Text>
                <Text style={styles.restaurantCategory}>{restaurant.category}</Text>
                <View style={styles.restaurantInfo}>
                  <Text style={styles.restaurantInfoText}>
                    ⭐ {restaurant.rating}
                  </Text>
                  <Text style={styles.restaurantInfoText}>
                    🕐 {restaurant.deliveryTime} min
                  </Text>
                  <Text style={styles.restaurantInfoText}>
                    📍 {restaurant.distance} km
                  </Text>
                </View>
                <TouchableOpacity>
                  <Text style={styles.exploreButton}>Explore →</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

