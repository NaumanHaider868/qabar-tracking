import { Text, View } from 'react-native';

import { AppText, PageHeader, Screen } from '@/components/shared';
import { useNow } from '@/hooks/use-now';
import { clockToMinutes, formatClock } from '@/lib/format-clock';

import { PrayerLine } from '../components/prayer-line';
import { prayerScheduleMock } from '../data';
import { findNextPrayer, formatPrayerLead } from '../lib/next-prayer';
import { prayerLabel } from '../lib/prayer-label';
import { styles } from './namaz-screen.styles';

export function NamazScreen() {
  const now = useNow();
  const next = findNextPrayer(prayerScheduleMock.prayers, now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  return (
    <Screen topInset>
      <PageHeader title="Namaz" subtitle={prayerScheduleMock.note} />
      <View style={styles.hero}>
        <Text style={styles.name}>{prayerLabel(next.prayer.name)}</Text>
        <Text style={styles.clock}>{formatClock(next.prayer.time)}</Text>
        <AppText variant="meta">{formatPrayerLead(next)}</AppText>
      </View>
      {prayerScheduleMock.prayers.map((prayer) => {
        const active = prayer.name === next.prayer.name;
        const passed = !active && (next.isTomorrow || clockToMinutes(prayer.time) < nowMinutes);
        return <PrayerLine key={prayer.name} active={active} passed={passed} prayer={prayer} />;
      })}
    </Screen>
  );
}
