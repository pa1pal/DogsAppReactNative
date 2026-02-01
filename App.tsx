/**
 * DogsAppReactNative
 * A React Native app to browse dog breeds and view random images
 *
 * Features:
 * - Browse all dog breeds in a scrollable list
 * - View random images for each breed
 * - Pull-to-refresh on breed list
 * - Refresh button for new random images
 */

import React, {useEffect} from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import branch, {BranchEvent} from 'react-native-branch';

// Import screens
import BreedListScreen from './src/screens/BreedListScreen';
import BreedDetailScreen from './src/screens/BreedDetailScreen';

// Define navigation param types for type safety
export type RootStackParamList = {
  BreedList: undefined;
  BreedDetail: {breed: string};
};

// Create the stack navigator
const Stack = createNativeStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
branch.subscribe({
        onOpenStart: ({
        uri,
        cachedInitialEvent
        }) => {
        console.log(
        'subscribe onOpenStart, will open ' +
        uri +
        ' cachedInitialEvent is ' +
        cachedInitialEvent,
        );
        },
        onOpenComplete: ({
        error,
        params,
        uri
        }) => {
        if (error) {
        console.error(
        'subscribe onOpenComplete, Error from opening uri: ' +
        uri +
        ' error: ' +
        error,
        );
        return;
        }
        else if (params) {
        if (!params['+clicked_branch_link']) {
        if (params['+non_branch_link']) {
        console.log('non_branch_link: ' + uri);
        // Route based on non-Branch links
        return;
        }
        } else {
        // Handle params
        let deepLinkPath = params.$deeplink_path as string;
        let canonicalUrl = params.$canonical_url as string;
        // Route based on Branch link data
        return
        }
        }
        },
        });

// Log Branch event on app mount
  useEffect(() => {
    const logBranchEvent = async () => {
      try {
        // Create a BranchUniversalObject
        const buo = await branch.createBranchUniversalObject('item/12345', {
          canonicalUrl: 'https://branch.io/item/12345',
          title: 'My Item Title',
          contentMetadata: {
            quantity: 1,
            price: 23.2,
            sku: '1994320302',
            productName: 'my_product_name1',
            productBrand: 'my_prod_Brand1',
            productCategory: 'Electronics',
            customMetadata: {
              custom_key1: 'custom_value1',
              custom_key2: 'custom_value2',
            },
          },
        });

        // Define content data
        const params = {
          transaction_id: 'tras_Id_1232343434',
          currency: 'USD',
          revenue: 180.2,
          shipping: 10.5,
          tax: 13.5,
          coupon: 'promo-1234',
          affiliation: 'high_fi',
          description: 'Preferred purchase',
          purchase_loc: 'Palo Alto',
          store_pickup: 'unavailable',
          customData: {
            Custom_Event_Property_Key1: 'Custom_Event_Property_val1',
            Custom_Event_Property_Key2: 'Custom_Event_Property_val2',
          },
        };

        // Create an event and associate the BranchUniversalObject with it
        const event = new BranchEvent(BranchEvent.Purchase, [buo], params);

        // Log the event
        await event.logEvent();
        console.log('Branch Purchase event logged successfully');
      } catch (error) {
        console.error('Error logging Branch event:', error);
      }
    };

    logBranchEvent();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="BreedList"
          screenOptions={{
            // Header styling
            headerStyle: {
              backgroundColor: '#4A90D9',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: '600',
            },
            // Animation
            animation: 'slide_from_right',
          }}>
          {/* Home Screen - Breed List */}
          <Stack.Screen
            name="BreedList"
            component={BreedListScreen}
            options={{
              title: 'Dog Breeds',
              headerLargeTitle: true,
            }}
          />
          {/* Detail Screen - Breed Image */}
          <Stack.Screen
            name="BreedDetail"
            component={BreedDetailScreen}
            options={{
              // Title is set dynamically in the screen component
              title: 'Breed',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );

  
}

export default App;
