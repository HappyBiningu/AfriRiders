import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const AccountScreen = ({navigation}) => {
  const theme = useTheme();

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
    topView: {
      marginTop: 40,
      alignItems: 'center',
    },
    logo: {
      width: 120,
      height: 120,
      marginBottom: theme.spacing.xl,
    },
    welcomeText: {
      fontSize: 16,
      fontFamily: theme.typography.bold,
      color: theme.colors.white,
      textAlign: 'center',
      marginBottom: theme.spacing.xl,
    },
    signInButton: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: theme.colors.white,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      width: '100%',
      alignItems: 'center',
    },
    signInButtonText: {
      color: theme.colors.white,
      fontFamily: theme.typography.bold,
      fontSize: 12,
    },
    signUpButton: {
      backgroundColor: theme.colors.white,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      width: '100%',
      alignItems: 'center',
    },
    signUpButtonText: {
      color: theme.colors.primary,
      fontFamily: theme.typography.bold,
      fontSize: 12,
    },
    signOptionsContainer: {
      marginTop: 120,
      width: '100%',
    },
    signLabel: {
      color: theme.colors.textSecondary,
      fontFamily: theme.typography.regular,
      fontSize: 8,
      textAlign: 'center',
      margin: theme.spacing.sm,
    },
    socialButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: theme.spacing.md,
    },
    socialButton: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: theme.colors.white,
      justifyContent: 'center',
      alignItems: 'center',
      margin: theme.spacing.sm,
    },
  });

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../../assets/images/lobby-background.png')}
        style={styles.background}
        resizeMode="cover">
        <View style={styles.topView}>
          <Image
            source={require('../../../assets/images/grub-logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.welcomeText}>Welcome to AfriRiders</Text>
        </View>

        <View style={styles.signOptionsContainer}>
          <TouchableOpacity
            style={styles.signInButton}
            onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.signInButtonText}>SIGN IN</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.signUpButton}
            onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signUpButtonText}>SIGN UP</Text>
          </TouchableOpacity>

          <Text style={styles.signLabel}>----OR CONTINUE WITH----</Text>

          <View style={styles.socialButtonsContainer}>
            <TouchableOpacity style={styles.socialButton}>
              <Image
                source={require('../../../assets/images/facebook-icon.png')}
                style={{width: 24, height: 24}}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Image
                source={require('../../../assets/images/google-icon.png')}
                style={{width: 24, height: 24}}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Image
                source={require('../../../assets/images/apple-icon.png')}
                style={{width: 24, height: 24}}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default AccountScreen;

