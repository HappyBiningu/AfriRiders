import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Image,
  ScrollView,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SignInScreen = ({navigation}) => {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    background: {
      flex: 1,
    },
    scrollView: {
      flex: 1,
    },
    topView: {
      paddingTop: 40,
      paddingHorizontal: theme.spacing.md,
      alignItems: 'center',
    },
    logo: {
      width: 100,
      height: 100,
      marginBottom: theme.spacing.lg,
    },
    header: {
      fontSize: 20,
      fontFamily: theme.typography.bold,
      color: theme.colors.text,
      textAlign: 'center',
      marginBottom: theme.spacing.xl,
    },
    input: {
      backgroundColor: 'transparent',
      borderWidth: 0.8,
      borderColor: theme.colors.borderLight,
      borderRadius: theme.borderRadius.sm,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      color: theme.colors.text,
      fontFamily: theme.typography.regular,
      fontSize: 12,
    },
    inputHint: {
      color: theme.colors.textSecondary,
      fontFamily: theme.typography.regular,
      fontSize: 12,
      marginLeft: theme.spacing.md,
    },
    confirmButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      alignItems: 'center',
    },
    confirmButtonText: {
      color: theme.colors.white,
      fontFamily: theme.typography.bold,
      fontSize: 12,
    },
    signLabel: {
      color: theme.colors.textSecondary,
      fontFamily: theme.typography.regular,
      fontSize: 8,
      textAlign: 'center',
      margin: theme.spacing.sm,
    },
    goToSignUpButton: {
      alignItems: 'center',
      margin: theme.spacing.sm,
    },
    goToSignUpText: {
      color: theme.colors.primary,
      fontFamily: theme.typography.regular,
      fontSize: 8,
      borderBottomWidth: 0.5,
      borderBottomColor: theme.colors.primary,
    },
  });

  const handleSignIn = async () => {
    if (email && password) {
      try {
        await AsyncStorage.setItem('isAuthenticated', 'true');
        navigation.replace('Introduction');
      } catch (error) {
        console.error('Error signing in:', error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../../assets/images/sign-in-background.png')}
        style={styles.background}
        resizeMode="cover">
        <ScrollView style={styles.scrollView}>
          <View style={styles.topView}>
            <Image
              source={require('../../../assets/images/grub-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.header}>Welcome Back!</Text>

            <Text style={styles.inputHint}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor={theme.colors.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.inputHint}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={theme.colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity style={styles.confirmButton} onPress={handleSignIn}>
              <Text style={styles.confirmButtonText}>Sign In</Text>
            </TouchableOpacity>

            <Text style={styles.signLabel}>DON'T HAVE AN ACCOUNT?</Text>
            <TouchableOpacity
              style={styles.goToSignUpButton}
              onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.goToSignUpText}>SIGN UP</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ImageBackground>
    </View>
  );
};

export default SignInScreen;

