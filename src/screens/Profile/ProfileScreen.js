import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = ({navigation}) => {
  const theme = useTheme();
  const [userInfo, setUserInfo] = useState({
    firstName: 'Tinotenda',
    lastName: 'Biningu',
    phoneNumber: '0542424242',
  });

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollView: {
      flex: 1,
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
    profileInfo: {
      alignItems: 'center',
      padding: theme.spacing.lg,
    },
    profileImage: {
      width: 80,
      height: 80,
      borderRadius: 40,
      marginBottom: theme.spacing.md,
      backgroundColor: theme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    profileImageText: {
      fontSize: 30,
      color: theme.colors.white,
    },
    firstName: {
      fontFamily: theme.typography.bold,
      fontSize: 16,
      color: theme.colors.text,
      textAlign: 'center',
    },
    lastName: {
      fontFamily: theme.typography.bold,
      fontSize: 16,
      color: theme.colors.text,
      textAlign: 'center',
    },
    phoneNumber: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginTop: theme.spacing.xs,
    },
    actionButton: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      margin: theme.spacing.sm,
      padding: theme.spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    actionButtonText: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.text,
      flex: 1,
      marginLeft: theme.spacing.md,
    },
    actionIcon: {
      fontSize: 16,
      color: theme.colors.primary,
    },
    arrowIcon: {
      fontSize: 16,
      color: theme.colors.textSecondary,
    },
  });

  const handleLogout = async () => {
    try {
      await AsyncStorage.multiRemove([
        'isAuthenticated',
        'hasCompletedIntro',
        'hasSetLocation',
        'userAddress',
      ]);
      navigation.reset({
        index: 0,
        routes: [{name: 'Account'}],
      });
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Profile</Text>
        </View>

        <View style={styles.profileInfo}>
          <View style={styles.profileImage}>
            <Text style={styles.profileImageText}>
              {userInfo.firstName[0]}{userInfo.lastName[0]}
            </Text>
          </View>
          <Text style={styles.firstName}>{userInfo.firstName}</Text>
          <Text style={styles.lastName}>{userInfo.lastName}</Text>
          <Text style={styles.phoneNumber}>📱 {userInfo.phoneNumber}</Text>
        </View>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('EditProfile')}>
          <Text style={styles.actionIcon}>ℹ️</Text>
          <Text style={styles.actionButtonText}>Edit Profile</Text>
          <Text style={styles.arrowIcon}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('EditAddresses')}>
          <Text style={styles.actionIcon}>📍</Text>
          <Text style={styles.actionButtonText}>My Address</Text>
          <Text style={styles.arrowIcon}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('EditCreditCards')}>
          <Text style={styles.actionIcon}>💳</Text>
          <Text style={styles.actionButtonText}>Payment</Text>
          <Text style={styles.arrowIcon}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            theme.toggleTheme();
          }}>
          <Text style={styles.actionIcon}>🌙</Text>
          <Text style={styles.actionButtonText}>Dark Mode</Text>
          <Text style={styles.arrowIcon}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleLogout}>
          <Text style={styles.actionIcon}>🚪</Text>
          <Text style={styles.actionButtonText}>Logout</Text>
          <Text style={styles.arrowIcon}>→</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

