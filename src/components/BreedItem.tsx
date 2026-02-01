/**
 * BreedItem Component
 * Displays a single breed item in the list with capitalized name
 */

import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface BreedItemProps {
  breed: string;
  onPress: (breed: string) => void;
}

/**
 * Capitalizes the first letter of a string
 */
const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

const BreedItem: React.FC<BreedItemProps> = ({breed, onPress}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(breed)}
      activeOpacity={0.7}>
      <View style={styles.content}>
        <Text style={styles.breedName}>{capitalize(breed)}</Text>
        <Text style={styles.arrow}>›</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  breedName: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333333',
  },
  arrow: {
    fontSize: 24,
    color: '#999999',
  },
});

export default BreedItem;
