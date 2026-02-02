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

const SearchScreen = ({route, navigation}) => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState(route.params?.query || '');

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
    searchInput: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.sm,
      padding: theme.spacing.md,
      margin: theme.spacing.sm,
      fontFamily: theme.typography.regular,
      fontSize: 12,
      color: theme.colors.text,
    },
    resultsContainer: {
      flex: 1,
      padding: theme.spacing.md,
    },
    emptyText: {
      textAlign: 'center',
      color: theme.colors.textSecondary,
      fontSize: 12,
      marginTop: theme.spacing.xl,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Search</Text>
        <View style={{width: 30}} />
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search for food, restaurants..."
        placeholderTextColor={theme.colors.textSecondary}
        value={searchQuery}
        onChangeText={setSearchQuery}
        autoFocus
      />

      <ScrollView style={styles.resultsContainer}>
        <Text style={styles.emptyText}>
          {searchQuery ? `Search results for "${searchQuery}"` : 'Start typing to search...'}
        </Text>
      </ScrollView>
    </View>
  );
};

export default SearchScreen;

