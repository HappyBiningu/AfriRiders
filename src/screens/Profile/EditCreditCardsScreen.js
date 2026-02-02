import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const EditCreditCardsScreen = ({navigation}) => {
  const theme = useTheme();
  const [cards] = useState([
    {id: 1, number: '**** **** **** 1234', expiry: '12/25'},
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
      textAlign: 'center',
      marginBottom: theme.spacing.md,
    },
    cardContainer: {
      marginVertical: theme.spacing.md,
    },
    cardImage: {
      width: '100%',
      height: 200,
      borderRadius: theme.borderRadius.md,
    },
    cardNumber: {
      position: 'absolute',
      top: 80,
      left: 20,
      color: theme.colors.white,
      fontSize: 16,
      fontFamily: theme.typography.bold,
    },
    cardExpiry: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      color: theme.colors.white,
      fontSize: 12,
    },
    addButton: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.lg,
      margin: theme.spacing.sm,
      alignItems: 'center',
    },
    addButtonText: {
      color: theme.colors.text,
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
        <Text style={styles.headerText}>Credit Cards</Text>
        <View style={{width: 30}} />
      </View>

      <ScrollView style={styles.scrollView}>
        <Text style={styles.sectionHeader}>Saved Cards</Text>
        {cards.map(card => (
          <View key={card.id} style={styles.cardContainer}>
            <Image
              source={require('../../../assets/images/credit-card.png')}
              style={styles.cardImage}
            />
            <Text style={styles.cardNumber}>{card.number}</Text>
            <Text style={styles.cardExpiry}>{card.expiry}</Text>
          </View>
        ))}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddCreditCard')}>
          <Text style={styles.addButtonText}>+ Add New Card</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default EditCreditCardsScreen;

