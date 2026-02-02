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

const SignUpScreen = ({navigation}) => {
  const theme = useTheme();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');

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
    },
    header: {
      fontSize: 20,
      fontFamily: theme.typography.bold,
      color: theme.colors.text,
      textAlign: 'center',
      padding: theme.spacing.lg,
      marginBottom: theme.spacing.md,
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
      color: theme.colors.text,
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
    goToSignInButton: {
      alignItems: 'center',
      margin: theme.spacing.sm,
    },
    goToSignInText: {
      color: theme.colors.primary,
      fontFamily: theme.typography.regular,
      fontSize: 8,
      borderBottomWidth: 0.5,
      borderBottomColor: theme.colors.primary,
    },
  });

  const handleSignUp = async () => {
    if (firstName && lastName && email && password && mobileNumber) {
      try {
        await AsyncStorage.setItem('isAuthenticated', 'true');
        navigation.replace('Introduction');
      } catch (error) {
        console.error('Error signing up:', error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../../assets/images/register-background.png')}
        style={styles.background}
        resizeMode="cover">
        <ScrollView style={styles.scrollView}>
          <View style={styles.topView}>
            <Text style={styles.header}>Create Account</Text>

            <Text style={styles.inputHint}>First Name</Text>
            <TextInput
              style={styles.input}
              placeholder="First Name"
              placeholderTextColor={theme.colors.textSecondary}
              value={firstName}
              onChangeText={setFirstName}
            />

            <Text style={styles.inputHint}>Last Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Last Name"
              placeholderTextColor={theme.colors.textSecondary}
              value={lastName}
              onChangeText={setLastName}
            />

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

            <Text style={styles.inputHint}>Mobile Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Mobile Number"
              placeholderTextColor={theme.colors.textSecondary}
              value={mobileNumber}
              onChangeText={setMobileNumber}
              keyboardType="phone-pad"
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

            <TouchableOpacity style={styles.confirmButton} onPress={handleSignUp}>
              <Text style={styles.confirmButtonText}>Sign Up</Text>
            </TouchableOpacity>

            <Text style={styles.signLabel}>ALREADY HAVE AN ACCOUNT?</Text>
            <TouchableOpacity
              style={styles.goToSignInButton}
              onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.goToSignInText}>SIGN IN</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ImageBackground>
    </View>
  );
};

export default SignUpScreen;

