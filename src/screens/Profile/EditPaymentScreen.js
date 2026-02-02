import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const EditPaymentScreen = ({navigation}) => {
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
      flexDirection: 'row',
      alignItems: 'center',
    },
    backButton: {
      color: theme.colors.textSecondary,
      fontSize: 12,
      marginRight: theme.spacing.md,
    },
    headerText: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.text,
      flex: 1,
      textAlign: 'center',
    },
    scrollView: {
      flex: 1,
      padding: theme.spacing.md,
    },
    sectionHeader: {
      fontFamily: theme.typography.bold,
      fontSize: 16,
      color: theme.colors.text,
      textAlign: 'center',
      marginBottom: theme.spacing.md,
    },
    paymentMethod: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
    },
    paymentMethodHeader: {
      fontFamily: theme.typography.bold,
      fontSize: 11,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    paymentMethodText: {
      fontFamily: theme.typography.regular,
      fontSize: 11,
      color: theme.colors.text,
    },
    changeButton: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      alignItems: 'center',
    },
    changeButtonText: {
      color: theme.colors.text,
      fontFamily: theme.typography.regular,
      fontSize: 10,
      textAlign: 'center',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Payment Method</Text>
        <View style={{width: 30}} />
      </View>

      <ScrollView style={styles.scrollView}>
        <Text style={styles.sectionHeader}>Saved Cards</Text>
        <View style={styles.paymentMethod}>
          <Text style={styles.paymentMethodHeader}>Credit Card</Text>
          <Text style={styles.paymentMethodText}>**** **** **** 1234</Text>
        </View>

        <TouchableOpacity
          style={styles.changeButton}
          onPress={() => navigation.navigate('EditCreditCards')}>
          <Text style={styles.changeButtonText}>Change Payment Method</Text>
        </TouchableOpacity>

        <Text style={styles.sectionHeader}>Another Method</Text>
        <View style={styles.paymentMethod}>
          <Text style={styles.paymentMethodHeader}>Cash on Delivery</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default EditPaymentScreen;

