import * as Linking from 'expo-linking';
import { Platform } from 'react-native';

import type { Coordinates, JourneyMode } from '@/types';

export async function openRoute(coordinates: Coordinates, mode: JourneyMode): Promise<void> {
  const { latitude, longitude } = coordinates;
  const travel = mode === 'walk' ? 'walking' : 'driving';
  const directionFlag = mode === 'walk' ? 'w' : 'd';
  const url = Platform.select({
    ios: `http://maps.apple.com/?daddr=${latitude},${longitude}&dirflg=${directionFlag}`,
    default: `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}&travelmode=${travel}`,
  });

  if (!url) {
    throw new Error('No maps URL for this platform.');
  }

  await Linking.openURL(url);
}
