/**
 * BreedListScreen
 * Home screen displaying a scrollable list of dog breeds
 * Features: loading indicator, error handling, pull-to-refresh
 */

import React, {useEffect, useState, useCallback} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
  RefreshControl,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../App';
import {getAllBreeds} from '../services/api';
import BreedItem from '../components/BreedItem';

type BreedListScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'BreedList'>;
};

const BreedListScreen: React.FC<BreedListScreenProps> = ({navigation}) => {
  // State for breeds data
  const [breeds, setBreeds] = useState<string[]>([]);
  // Loading state for initial fetch
  const [loading, setLoading] = useState<boolean>(true);
  // Refreshing state for pull-to-refresh
  const [refreshing, setRefreshing] = useState<boolean>(false);
  // Error state
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches breeds from the API
   * @param isRefresh - Whether this is a pull-to-refresh action
   */
  const fetchBreeds = useCallback(async (isRefresh = false) => {
    try {
      // Set appropriate loading state
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const data = await getAllBreeds();
      setBreeds(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch breeds';
      setError(errorMessage);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Fetch breeds on component mount
  useEffect(() => {
    fetchBreeds();
  }, [fetchBreeds]);

  /**
   * Handles navigation to breed detail screen
   */
  const handleBreedPress = (breed: string) => {
    navigation.navigate('BreedDetail', {breed});
  };

  /**
   * Handles pull-to-refresh action
   */
  const handleRefresh = () => {
    fetchBreeds(true);
  };

  /**
   * Renders a single breed item
   */
  const renderBreedItem = ({item}: {item: string}) => (
    <BreedItem breed={item} onPress={handleBreedPress} />
  );

  /**
   * Key extractor for FlatList
   */
  const keyExtractor = (item: string) => item;

  // Show loading indicator on initial load
  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#4A90D9" />
        <Text style={styles.loadingText}>Loading breeds...</Text>
      </SafeAreaView>
    );
  }

  // Show error message if API fails
  if (error) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.retryText} onPress={() => fetchBreeds()}>
          Tap to retry
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={breeds}
        renderItem={renderBreedItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#4A90D9']}
            tintColor="#4A90D9"
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No breeds found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  listContent: {
    paddingVertical: 10,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666666',
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#FF3B30',
    textAlign: 'center',
    marginBottom: 12,
  },
  retryText: {
    fontSize: 16,
    color: '#4A90D9',
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#999999',
  },
});

export default BreedListScreen;
