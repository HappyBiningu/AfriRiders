import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';

const FilterScreen = ({navigation}) => {
  const theme = useTheme();
  const [sortBy, setSortBy] = useState('Popular');
  const [selectedCategories, setSelectedCategories] = useState([]);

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
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionHeader: {
      fontFamily: theme.typography.bold,
      fontSize: 12,
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    sortButton: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.lg,
      margin: theme.spacing.xs,
      alignItems: 'center',
    },
    sortButtonActive: {
      backgroundColor: theme.colors.primary,
    },
    sortButtonText: {
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.textSecondary,
    },
    sortButtonTextActive: {
      color: theme.colors.white,
    },
    categoryItem: {
      alignItems: 'center',
      margin: theme.spacing.sm,
    },
    categoryIcon: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: theme.colors.backgroundSecondary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: theme.spacing.xs,
    },
    categoryIconSelected: {
      backgroundColor: theme.colors.primary,
    },
    categoryName: {
      fontFamily: theme.typography.regular,
      fontSize: 8,
      color: theme.colors.text,
    },
    categoryNameSelected: {
      color: theme.colors.primary,
    },
    applyButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.md,
      margin: theme.spacing.md,
      alignItems: 'center',
    },
    applyButtonText: {
      color: theme.colors.white,
      fontFamily: theme.typography.regular,
      fontSize: 12,
    },
  });

  const sortOptions = ['Popular', 'Rating', 'Distance', 'Delivery Time'];
  const categories = [
    {id: 1, name: 'All'},
    {id: 2, name: 'Pizza'},
    {id: 3, name: 'Rice'},
    {id: 4, name: 'Chicken'},
  ];

  const toggleCategory = categoryId => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Filter</Text>
        <View style={{width: 30}} />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Sort By</Text>
          {sortOptions.map(option => {
            const isActive = sortBy === option;
            return (
              <TouchableOpacity
                key={option}
                style={[styles.sortButton, isActive && styles.sortButtonActive]}
                onPress={() => setSortBy(option)}>
                <Text
                  style={[
                    styles.sortButtonText,
                    isActive && styles.sortButtonTextActive,
                  ]}>
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Categories</Text>
          <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
            {categories.map(category => {
              const isSelected = selectedCategories.includes(category.id);
              return (
                <TouchableOpacity
                  key={category.id}
                  style={styles.categoryItem}
                  onPress={() => toggleCategory(category.id)}>
                  <View
                    style={[
                      styles.categoryIcon,
                      isSelected && styles.categoryIconSelected,
                    ]}>
                    <Text style={{fontSize: 20}}>🍕</Text>
                  </View>
                  <Text
                    style={[
                      styles.categoryName,
                      isSelected && styles.categoryNameSelected,
                    ]}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.applyButton}
        onPress={() => navigation.goBack()}>
        <Text style={styles.applyButtonText}>Apply Filter</Text>
      </TouchableOpacity>
    </View>
  );
};

export default FilterScreen;

