import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const OrdersScreen = ({navigation}) => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('Active');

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
    },
    headerText: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      textAlign: 'center',
    },
    tabsContainer: {
      flexDirection: 'row',
      padding: theme.spacing.md,
      backgroundColor: theme.colors.background,
    },
    tab: {
      flex: 1,
      padding: theme.spacing.sm,
      borderBottomWidth: 0.8,
      borderBottomColor: theme.colors.border,
      alignItems: 'center',
    },
    tabActive: {
      borderBottomColor: theme.colors.primary,
    },
    tabText: {
      fontSize: 10,
      color: theme.colors.textSecondary,
      fontFamily: theme.typography.regular,
    },
    tabTextActive: {
      color: theme.colors.text,
      fontFamily: theme.typography.bold,
    },
    scrollView: {
      flex: 1,
      padding: theme.spacing.md,
    },
    orderItem: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    orderRestaurantName: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    orderId: {
      fontFamily: theme.typography.regular,
      fontSize: 10,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.sm,
    },
    orderSection: {
      marginTop: theme.spacing.sm,
    },
    orderSectionHeader: {
      fontFamily: theme.typography.bold,
      fontSize: 10,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    orderSectionText: {
      fontFamily: theme.typography.regular,
      fontSize: 10,
      color: theme.colors.textSecondary,
      marginLeft: theme.spacing.sm,
    },
    orderActions: {
      flexDirection: 'row',
      borderTopWidth: 0.8,
      borderTopColor: theme.colors.border,
      marginTop: theme.spacing.sm,
      paddingTop: theme.spacing.sm,
    },
    orderAction: {
      flex: 1,
      padding: theme.spacing.sm,
      alignItems: 'center',
    },
    orderActionText: {
      fontFamily: theme.typography.regular,
      fontSize: 10,
      color: theme.colors.primary,
    },
    orderActionTextSecondary: {
      color: theme.colors.textSecondary,
    },
    emptyText: {
      textAlign: 'center',
      color: theme.colors.textSecondary,
      fontSize: 12,
      marginTop: theme.spacing.xl,
    },
  });

  const activeOrders = [];
  const completedOrders = [
    {
      id: 'ORD001',
      restaurantName: "Sergio's Pizza",
      deliveredTo: '123 Main St, City',
      date: '2024-01-15',
    },
  ];

  const orders = activeTab === 'Active' ? activeOrders : completedOrders;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>My Orders</Text>
      </View>
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Active' && styles.tabActive]}
          onPress={() => setActiveTab('Active')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'Active' && styles.tabTextActive,
            ]}>
            Active
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Completed' && styles.tabActive]}
          onPress={() => setActiveTab('Completed')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'Completed' && styles.tabTextActive,
            ]}>
            Completed
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.scrollView}>
        {orders.length === 0 ? (
          <Text style={styles.emptyText}>
            {activeTab === 'Active'
              ? 'No active orders'
              : 'No completed orders'}
          </Text>
        ) : (
          orders.map(order => (
            <View key={order.id} style={styles.orderItem}>
              <Text style={styles.orderRestaurantName}>{order.restaurantName}</Text>
              <Text style={styles.orderId}>Order ID: {order.id}</Text>
              {order.deliveredTo && (
                <View style={styles.orderSection}>
                  <Text style={styles.orderSectionHeader}>Delivered To:</Text>
                  <Text style={styles.orderSectionText}>{order.deliveredTo}</Text>
                </View>
              )}
              {order.date && (
                <View style={styles.orderSection}>
                  <Text style={styles.orderSectionHeader}>Date:</Text>
                  <Text style={styles.orderSectionText}>{order.date}</Text>
                </View>
              )}
              {activeTab === 'Completed' && (
                <View style={styles.orderActions}>
                  <TouchableOpacity style={styles.orderAction}>
                    <Text style={styles.orderActionText}>Order Again</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.orderAction}>
                    <Text style={[styles.orderActionText, styles.orderActionTextSecondary]}>
                      Rate
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default OrdersScreen;

