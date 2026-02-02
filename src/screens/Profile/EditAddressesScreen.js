import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const EditAddressesScreen = ({navigation}) => {
  const theme = useTheme();
  const [addresses] = useState([
    {id: 1, type: 'Home', address: '123 Main St, City', isDefault: true},
  ]);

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
      marginBottom: theme.spacing.md,
    },
    addressItem: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    addressItemSelected: {
      borderColor: theme.colors.primary,
      borderWidth: 1.5,
    },
    addressType: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    addressText: {
      fontFamily: theme.typography.regular,
      fontSize: 10,
      color: theme.colors.textSecondary,
    },
    addButton: {
      borderWidth: 0.5,
      borderColor: theme.colors.textSecondary,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.sm,
      margin: theme.spacing.sm,
      alignItems: 'center',
    },
    addButtonText: {
      color: theme.colors.textSecondary,
      fontFamily: theme.typography.bold,
      fontSize: 12,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>My Addresses</Text>
        <View style={{width: 30}} />
      </View>

      <ScrollView style={styles.scrollView}>
        <Text style={styles.sectionHeader}>Saved Addresses</Text>
        {addresses.map(address => (
          <TouchableOpacity
            key={address.id}
            style={[
              styles.addressItem,
              address.isDefault && styles.addressItemSelected,
            ]}>
            <Text style={styles.addressType}>{address.type}</Text>
            <Text style={styles.addressText}>{address.address}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('NewAddress')}>
          <Text style={styles.addButtonText}>+ Add New Address</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default EditAddressesScreen;

