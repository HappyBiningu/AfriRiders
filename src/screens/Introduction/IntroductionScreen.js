import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const IntroductionScreen = ({navigation}) => {
  const theme = useTheme();
  const [currentPage, setCurrentPage] = useState(0);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollView: {
      flex: 1,
    },
    pageContainer: {
      flex: 1,
      padding: theme.spacing.lg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      width: '100%',
      height: 300,
      marginBottom: theme.spacing.xl,
      resizeMode: 'contain',
    },
    header: {
      fontSize: 16,
      fontFamily: theme.typography.bold,
      color: theme.colors.text,
      textAlign: 'center',
      margin: theme.spacing.md,
      padding: theme.spacing.md,
    },
    description: {
      fontSize: 12,
      fontFamily: theme.typography.regular,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginHorizontal: theme.spacing.lg,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: theme.spacing.xl,
    },
    indicator: {
      width: 30,
      height: 3,
      marginHorizontal: 4,
      marginTop: theme.spacing.lg,
    },
    indicatorActive: {
      backgroundColor: theme.colors.primary,
    },
    indicatorInactive: {
      backgroundColor: theme.colors.border,
    },
    nextButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.md,
      marginHorizontal: theme.spacing.md,
      minWidth: 100,
      alignItems: 'center',
    },
    nextButtonText: {
      color: theme.colors.white,
      fontFamily: theme.typography.bold,
      fontSize: 12,
    },
    skipButton: {
      padding: theme.spacing.md,
      alignItems: 'center',
    },
    skipButtonText: {
      color: theme.colors.textSecondary,
      fontFamily: theme.typography.bold,
      fontSize: 10,
    },
  });

  const pages = [
    {
      image: require('../../../assets/images/first-intro-image.png'),
      header: 'Find Food You Love',
      description: 'Discover the best restaurants and food options near you',
    },
    {
      image: require('../../../assets/images/second-intro-image.png'),
      header: 'Fast Delivery',
      description: 'Get your food delivered quickly and safely to your doorstep',
    },
    {
      image: require('../../../assets/images/third-intro-image.png'),
      header: 'Live Tracking',
      description: 'Track your order in real-time from restaurant to your door',
    },
  ];

  const handleNext = async () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      try {
        await AsyncStorage.setItem('hasCompletedIntro', 'true');
        navigation.replace('SetFirstLocation');
      } catch (error) {
        console.error('Error saving intro status:', error);
      }
    }
  };

  const handleSkip = async () => {
    try {
      await AsyncStorage.setItem('hasCompletedIntro', 'true');
      navigation.replace('SetFirstLocation');
    } catch (error) {
      console.error('Error saving intro status:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        pagingEnabled
        horizontal
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={event => {
          const pageIndex = Math.round(
            event.nativeEvent.contentOffset.x /
              event.nativeEvent.layoutMeasurement.width,
          );
          setCurrentPage(pageIndex);
        }}>
        {pages.map((page, index) => (
          <View key={index} style={styles.pageContainer}>
            <Image source={page.image} style={styles.image} />
            <Text style={styles.header}>{page.header}</Text>
            <Text style={styles.description}>{page.description}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipButtonText}>SKIP</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {currentPage === pages.length - 1 ? 'GET STARTED' : 'NEXT'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        {pages.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              index === currentPage
                ? styles.indicatorActive
                : styles.indicatorInactive,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

export default IntroductionScreen;

