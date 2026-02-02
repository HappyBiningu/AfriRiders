import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SetFirstLocationScreen = ({navigation}) => {
  const theme = useTheme();
  const [address, setAddress] = useState('');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    background: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing.lg,
    },
    wrapper: {
      backgroundColor: theme.colors.backgroundSecondary,
      padding: theme.spacing.md,
      margin: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      width: '90%',
    },
    header: {
      fontSize: 16,
      fontFamily: theme.typography.bold,
      color: theme.colors.text,
      textAlign: 'center',
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    input: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.text,
      padding: theme.spacing.sm,
      borderWidth: 0.8,
      borderColor: theme.colors.border,
      borderRadius: theme.borderRadius.md,
      margin: theme.spacing.sm,
      backgroundColor: theme.colors.backgroundSecondary,
    },
    inputHint: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.textSecondary,
      padding: theme.spacing.sm,
    },
    nextButton: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      borderRadius: theme.borderRadius.xl,
      backgroundColor: theme.colors.primary,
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
      marginTop: theme.spacing.sm,
    },
    skipButtonText: {
      fontFamily: theme.typography.regular,
      fontSize: 10,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
  });

  const handleNext = async () => {
    if (address.trim()) {
      try {
        await AsyncStorage.setItem('hasSetLocation', 'true');
        await AsyncStorage.setItem('userAddress', address);
        navigation.replace('MainWindow');
      } catch (error) {
        console.error('Error saving location:', error);
      }
    }
  };

  const handleSkip = async () => {
    try {
      await AsyncStorage.setItem('hasSetLocation', 'true');
      navigation.replace('MainWindow');
    } catch (error) {
      console.error('Error skipping location:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../../assets/images/set-first-location-background.png')}
        style={styles.background}
        resizeMode="cover">
        <View style={styles.wrapper}>
          <Text style={styles.header}>Set Your Location</Text>
          <Text style={styles.inputHint}>Enter your delivery address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your address"
            placeholderTextColor={theme.colors.textSecondary}
            value={address}
            onChangeText={setAddress}
            multiline
          />
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>NEXT</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipButtonText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};

export default SetFirstLocationScreen;

