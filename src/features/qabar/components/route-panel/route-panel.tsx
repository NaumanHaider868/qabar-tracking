import { useState } from 'react';
import { View } from 'react-native';

import { AppText, PrimaryButton } from '@/components/shared';
import type { Qabar } from '@/types';

import { openRoute } from '../../lib/open-route';
import { styles } from './route-panel.styles';

type RoutePanelProps = {
  qabar: Qabar;
};

export function RoutePanel({ qabar }: RoutePanelProps) {
  const [error, setError] = useState<string | null>(null);

  async function onOpenRoute() {
    setError(null);
    try {
      await openRoute(qabar.coordinates, 'drive');
    } catch {
      setError('The maps app could not be opened on this phone.');
    }
  }

  return (
    <View style={styles.panel}>
      <AppText variant="meta">Opens the road to this grave in your maps app.</AppText>
      {error ? <AppText style={styles.error}>{error}</AppText> : null}
      <PrimaryButton label="Open the route" onPress={() => void onOpenRoute()} />
    </View>
  );
}
