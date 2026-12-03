import { Text, View } from 'react-native';

import { AppIcon } from '@/components/shared';
import { formatClock } from '@/lib/format-clock';
import { colors } from '@/theme';
import type { PrayerTime } from '@/types';

import { prayerLabel } from '../../lib/prayer-label';
import { styles } from './prayer-line.styles';

type PrayerLineProps = {
  prayer: PrayerTime;
  active: boolean;
  passed: boolean;
};

export function PrayerLine({ prayer, active, passed }: PrayerLineProps) {
  return (
    <View style={[styles.row, active && styles.active]}>
      <View style={[styles.mark, passed && styles.markOn]}>
        {passed ? <AppIcon name="check" size={14} tintColor={colors.onSky} /> : null}
        {active ? <View style={styles.dot} /> : null}
      </View>
      <Text style={[styles.name, passed && styles.passed]}>{prayerLabel(prayer.name)}</Text>
      <Text style={[styles.time, passed && styles.passed]}>{formatClock(prayer.time)}</Text>
    </View>
  );
}
