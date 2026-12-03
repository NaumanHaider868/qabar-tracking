import { useState } from 'react';
import { Text, View } from 'react-native';

import { AppText, PrimaryButton } from '@/components/shared';
import type { Qabar } from '@/types';

import { formatJourney, journeyTo } from '../../lib/journey';
import { openRoute } from '../../lib/open-route';
import { styles } from './route-panel.styles';

type RoutePanelProps = {
  qabar: Qabar;
};

export function RoutePanel({ qabar }: RoutePanelProps) {
  const [error, setError] = useState<string | null>(null);
  const journey = journeyTo(qabar.coordinates);

  async function onOpenRoute() {
    setError(null);
    try {
      await openRoute(qabar.coordinates, journey.mode);
    } catch {
      setError('The maps app could not be opened on this phone.');
    }
  }

  return (
    <View style={styles.panel}>
      <Text style={styles.summary}>{formatJourney(journey)}</Text>
      <AppText variant="meta">Opens the road to this grave in your maps app.</AppText>
      {error ? <AppText style={styles.error}>{error}</AppText> : null}
      <PrimaryButton label="Open the route" onPress={() => void onOpenRoute()} />
    </View>
  );
}
