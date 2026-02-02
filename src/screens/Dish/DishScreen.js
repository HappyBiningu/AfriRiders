import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const DishScreen = ({route, navigation}) => {
  const theme = useTheme();
  const {dish} = route.params || {
    dish: {
      id: 1,
      name: 'Neapolitan Pizza',
      description: 'Large pizza',
      price: 4.60,
      image: require('../../../assets/images/pizza-image.jpg'),
    },
  };

  const [quantity, setQuantity] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [remarks, setRemarks] = useState('');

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
      justifyContent: 'space-between',
    },
    backButton: {
      color: theme.colors.textSecondary,
      fontSize: 12,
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
    },
    dishImage: {
      width: '100%',
      height: 300,
      margin: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
    },
    dishInfo: {
      padding: theme.spacing.md,
    },
    dishName: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      textAlign: 'center',
    },
    dishDescription: {
      fontSize: 8,
      textAlign: 'center',
      color: theme.colors.textSecondary,
      marginTop: theme.spacing.xs,
    },
    dishPrice: {
      fontFamily: theme.typography.bold,
      fontSize: 16,
      color: theme.colors.primary,
      textAlign: 'center',
      marginTop: theme.spacing.sm,
    },
    quantityContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: theme.spacing.md,
    },
    quantityButton: {
      backgroundColor: theme.colors.rating,
      width: 30,
      height: 30,
      borderRadius: 15,
      justifyContent: 'center',
      alignItems: 'center',
    },
    quantityButtonText: {
      color: theme.colors.white,
      fontSize: 16,
      fontFamily: theme.typography.bold,
    },
    quantityText: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.rating,
      marginHorizontal: theme.spacing.md,
    },
    section: {
      padding: theme.spacing.md,
    },
    sectionHeader: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      marginBottom: theme.spacing.sm,
    },
    addOnItem: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.sm,
      margin: theme.spacing.sm,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    addOnItemSelected: {
      backgroundColor: theme.colors.primary,
    },
    addOnName: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.text,
    },
    addOnPrice: {
      fontFamily: theme.typography.bold,
      fontSize: 10,
      color: theme.colors.primary,
    },
    addOnPriceSelected: {
      color: theme.colors.white,
    },
    remarksInput: {
      borderWidth: 0.3,
      borderColor: theme.colors.border,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      fontFamily: theme.typography.regular,
      fontSize: 10,
      color: theme.colors.text,
      minHeight: 80,
      textAlignVertical: 'top',
    },
    addToCartButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.md,
      margin: theme.spacing.md,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    addToCartText: {
      color: theme.colors.white,
      fontFamily: theme.typography.bold,
      fontSize: 12,
    },
    addToCartPrice: {
      color: theme.colors.white,
      fontFamily: theme.typography.bold,
      fontSize: 12,
    },
  });

  const addOns = [
    {id: 1, name: 'mushrooms', price: 4.0},
    {id: 2, name: 'tomato', price: 2.0},
    {id: 3, name: 'cheese', price: 3.0},
    {id: 4, name: 'onion', price: 1.0},
  ];

  const toggleAddOn = addOnId => {
    if (selectedAddOns.includes(addOnId)) {
      setSelectedAddOns(selectedAddOns.filter(id => id !== addOnId));
    } else {
      setSelectedAddOns([...selectedAddOns, addOnId]);
    }
  };

  const calculateTotal = () => {
    const addOnsTotal = addOns
      .filter(addOn => selectedAddOns.includes(addOn.id))
      .reduce((sum, addOn) => sum + addOn.price, 0);
    return (dish.price + addOnsTotal) * quantity;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>{dish.name}</Text>
        <View style={{width: 30}} />
      </View>

      <ScrollView style={styles.scrollView}>
        <Image source={dish.image} style={styles.dishImage} />
        <View style={styles.dishInfo}>
          <Text style={styles.dishName}>{dish.name}</Text>
          <Text style={styles.dishDescription}>{dish.description}</Text>
          <Text style={styles.dishPrice}>${dish.price}</Text>
        </View>

        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(Math.max(1, quantity - 1))}>
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityText}>{quantity}</Text>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(quantity + 1)}>
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Add Ons</Text>
          {addOns.map(addOn => {
            const isSelected = selectedAddOns.includes(addOn.id);
            return (
              <TouchableOpacity
                key={addOn.id}
                style={[
                  styles.addOnItem,
                  isSelected && styles.addOnItemSelected,
                ]}
                onPress={() => toggleAddOn(addOn.id)}>
                <Text
                  style={[
                    styles.addOnName,
                    isSelected && {color: theme.colors.white},
                  ]}>
                  {addOn.name}
                </Text>
                <Text
                  style={[
                    styles.addOnPrice,
                    isSelected && styles.addOnPriceSelected,
                  ]}>
                  +${addOn.price}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Remarks</Text>
          <TextInput
            style={styles.remarksInput}
            placeholder="Add special instructions..."
            placeholderTextColor={theme.colors.textSecondary}
            value={remarks}
            onChangeText={setRemarks}
            multiline
          />
        </View>

        <TouchableOpacity
          style={styles.addToCartButton}
          onPress={() => navigation.navigate('Order', {dish, quantity, selectedAddOns, remarks})}>
          <Text style={styles.addToCartText}>Add to Cart</Text>
          <Text style={styles.addToCartPrice}>${calculateTotal().toFixed(2)}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default DishScreen;

