/**
 * BreedDetailScreen
 * Displays a random image for the selected breed
 * Features: loading spinner, refresh button, centered image with rounded corners
 */

import React, {useEffect, useState, useCallback, useLayoutEffect} from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../App';
import {getBreedImage} from '../services/api';

type BreedDetailScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'BreedDetail'
>;

// Get screen dimensions for responsive layout
const {width: screenWidth} = Dimensions.get('window');
const imageSize = screenWidth - 48; // 24px padding on each side

/**
 * Capitalizes the first letter of a string
 */
const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

const BreedDetailScreen: React.FC<BreedDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const {breed} = route.params;

  // State for image URL
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  // Loading state for API fetch
  const [loading, setLoading] = useState<boolean>(true);
  // Loading state for image loading
  const [imageLoading, setImageLoading] = useState<boolean>(true);
  // Error state
  const [error, setError] = useState<string | null>(null);

  // Set the header title to the capitalized breed name
  useLayoutEffect(() => {
    navigation.setOptions({
      title: capitalize(breed),
    });
  }, [navigation, breed]);

  /**
   * Fetches a random image for the breed
   */
  const fetchBreedImage = useCallback(async () => {
    try {
      setLoading(true);
      setImageLoading(true);
      setError(null);

      const url = await getBreedImage(breed);
      setImageUrl(url);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch image';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [breed]);

  // Fetch image on component mount
  useEffect(() => {
    fetchBreedImage();
  }, [fetchBreedImage]);

  /**
   * Handles image load completion
   */
  const handleImageLoad = () => {
    setImageLoading(false);
  };

  /**
   * Handles image load error
   */
  const handleImageError = () => {
    setImageLoading(false);
    setError('Failed to load image');
  };

  // Show loading indicator while fetching image URL
  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#4A90D9" />
        <Text style={styles.loadingText}>Loading image...</Text>
      </SafeAreaView>
    );
  }

  // Show error message if API fails
  if (error && !imageUrl) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.button} onPress={fetchBreedImage}>
          <Text style={styles.buttonText}>Try Again</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.content}>
        {/* Image container with loading overlay */}
        <View style={styles.imageContainer}>
          {imageUrl && (
            <Image
              source={{uri: imageUrl}}
              style={styles.image}
              resizeMode="cover"
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          )}
          {/* Show spinner while image is loading */}
          {imageLoading && (
            <View style={styles.imageLoadingOverlay}>
              <ActivityIndicator size="large" color="#4A90D9" />
            </View>
          )}
        </View>

        {/* Refresh button */}
        <TouchableOpacity
          style={styles.button}
          onPress={fetchBreedImage}
          activeOpacity={0.8}>
          <Text style={styles.buttonText}>🔄 Refresh Image</Text>
        </TouchableOpacity>
      </View>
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  imageContainer: {
    width: imageSize,
    height: imageSize,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageLoadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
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
    marginBottom: 20,
  },
  button: {
    marginTop: 24,
    backgroundColor: '#4A90D9',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    shadowColor: '#4A90D9',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BreedDetailScreen;
