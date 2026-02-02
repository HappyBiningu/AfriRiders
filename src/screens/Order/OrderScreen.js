import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const OrderScreen = ({route, navigation}) => {
  const theme = useTheme();
  const {dish, quantity = 1, selectedAddOns = [], remarks = ''} = route.params || {};

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      backgroundColor: theme.colors.rating,
      padding: theme.spacing.md,
    },
    headerText: {
      fontFamily: theme.typography.bold,
      fontSize: 16,
      color: theme.colors.white,
      textAlign: 'center',
    },
    scrollView: {
      flex: 1,
      padding: theme.spacing.md,
    },
    orderItem: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      margin: theme.spacing.sm,
      padding: theme.spacing.md,
      flexDirection: 'row',
    },
    orderItemImage: {
      width: 60,
      height: 60,
      borderRadius: theme.borderRadius.sm,
      marginRight: theme.spacing.md,
    },
    orderItemInfo: {
      flex: 1,
    },
    orderItemName: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    orderItemPrice: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.primary,
    },
    quantityContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    quantityButton: {
      borderWidth: 0.3,
      borderColor: theme.colors.border,
      width: 25,
      height: 25,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: theme.borderRadius.sm,
    },
    quantityText: {
      fontFamily: theme.typography.regular,
      fontSize: 10,
      color: theme.colors.text,
      marginHorizontal: theme.spacing.sm,
    },
    summaryContainer: {
      backgroundColor: theme.colors.backgroundSecondary,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: theme.spacing.xs,
    },
    summaryLabel: {
      fontFamily: theme.typography.regular,
      fontSize: 10,
      color: theme.colors.textSecondary,
    },
    summaryValue: {
      fontFamily: theme.typography.bold,
      fontSize: 10,
      color: theme.colors.textSecondary,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: theme.spacing.md,
      paddingTop: theme.spacing.md,
      borderTopWidth: 0.3,
      borderTopColor: theme.colors.border,
    },
    totalLabel: {
      fontFamily: theme.typography.bold,
      fontSize: 16,
      color: theme.colors.primary,
    },
    totalValue: {
      fontFamily: theme.typography.bold,
      fontSize: 16,
      color: theme.colors.primary,
    },
    confirmButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.md,
      margin: theme.spacing.md,
      alignItems: 'center',
    },
    confirmButtonText: {
      color: theme.colors.white,
      fontFamily: theme.typography.bold,
      fontSize: 14,
    },
  });

  const calculateTotal = () => {
    if (!dish) return 0;
    const addOnsTotal = selectedAddOns.reduce((sum, id) => {
      // Calculate add-ons total (simplified)
      return sum + 2.0; // Placeholder
    }, 0);
    return (dish.price + addOnsTotal) * quantity;
  };

  if (!dish) {
    return (
      <View style={styles.container}>
        <Text style={styles.headerText}>No items in cart</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Order</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.orderItem}>
          <Image source={dish.image} style={styles.orderItemImage} />
          <View style={styles.orderItemInfo}>
            <Text style={styles.orderItemName}>{dish.name}</Text>
            <View style={styles.quantityContainer}>
              <TouchableOpacity style={styles.quantityButton}>
                <Text>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity style={styles.quantityButton}>
                <Text>+</Text>
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.orderItemPrice}>${dish.price}</Text>
        </View>

        <View style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>$2.00</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Item Total</Text>
            <Text style={styles.summaryValue}>${(dish.price * quantity).toFixed(2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${(calculateTotal() + 2.0).toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.confirmButton}
        onPress={() => {
          // Handle order confirmation
          navigation.navigate('MainWindow');
        }}>
        <Text style={styles.confirmButtonText}>Confirm Order</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OrderScreen;

