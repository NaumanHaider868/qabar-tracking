import * as Location from 'expo-location';
import { Alert, Linking, Platform } from 'react-native';

import type { Coordinates } from '@/types';

export async function readCurrentLocation(): Promise<Coordinates | null> {
  const servicesOn = await Location.hasServicesEnabledAsync();
  if (!servicesOn) {
    const enabled = await askToTurnLocationOn();
    if (!enabled) {
      return null;
    }
  }

  const permission = await Location.requestForegroundPermissionsAsync();
  if (permission.status !== Location.PermissionStatus.GRANTED) {
    askToAllowLocation();
    return null;
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
}

function askToTurnLocationOn(): Promise<boolean> {
  return new Promise((resolve) => {
    Alert.alert('Location is off', 'Turn on location to save where this grave is.', [
      { text: 'Not now', style: 'cancel', onPress: () => resolve(false) },
      {
        text: 'Turn on',
        onPress: () => {
          if (Platform.OS !== 'android') {
            void Linking.openSettings();
            resolve(false);
            return;
          }
          Location.enableNetworkProviderAsync()
            .then(() => resolve(true))
            .catch(() => {
              void Linking.openSettings();
              resolve(false);
            });
        },
      },
    ]);
  });
}

function askToAllowLocation() {
  Alert.alert('Location is off', 'Allow location so Qabar can save this place.', [
    { text: 'Not now', style: 'cancel' },
    { text: 'Open settings', onPress: () => void Linking.openSettings() },
  ]);
}
