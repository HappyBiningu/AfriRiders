import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const AddCreditCardScreen = ({navigation}) => {
  const theme = useTheme();
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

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
    saveButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      alignItems: 'center',
    },
    saveButtonText: {
      color: theme.colors.white,
      fontFamily: theme.typography.bold,
      fontSize: 12,
    },
    explanation: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      padding: theme.spacing.md,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Add Credit Card</Text>
        <View style={{width: 30}} />
      </View>

      <ScrollView style={styles.scrollView}>
        <Text style={styles.explanation}>Add a new credit card</Text>

        <Text style={styles.inputHint}>Card Number</Text>
        <TextInput
          style={styles.input}
          placeholder="1234 5678 9012 3456"
          placeholderTextColor={theme.colors.textSecondary}
          value={cardNumber}
          onChangeText={setCardNumber}
          keyboardType="numeric"
        />

        <Text style={styles.inputHint}>Cardholder Name</Text>
        <TextInput
          style={styles.input}
          placeholder="John Doe"
          placeholderTextColor={theme.colors.textSecondary}
          value={cardName}
          onChangeText={setCardName}
        />

        <Text style={styles.inputHint}>Expiry Date (MM/YY)</Text>
        <TextInput
          style={styles.input}
          placeholder="12/25"
          placeholderTextColor={theme.colors.textSecondary}
          value={expiry}
          onChangeText={setExpiry}
        />

        <Text style={styles.inputHint}>CVV</Text>
        <TextInput
          style={styles.input}
          placeholder="123"
          placeholderTextColor={theme.colors.textSecondary}
          value={cvv}
          onChangeText={setCvv}
          keyboardType="numeric"
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.saveButtonText}>Save Card</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AddCreditCardScreen;

