import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import { AppText, PageHeader, Screen } from '@/components/shared';
import { useNow } from '@/hooks/use-now';
import { apiMessage, getPrayerSchedule } from '@/lib/api';
import { clockToMinutes, formatClock } from '@/lib/format-clock';
import type { DailyPrayerSchedule } from '@/types';

import { PrayerLine } from '../components/prayer-line';
import { findNextPrayer, formatPrayerLead } from '../lib/next-prayer';
import { prayerLabel } from '../lib/prayer-label';
import { styles } from './namaz-screen.styles';

export function NamazScreen() {
  const now = useNow();
  const [schedule, setSchedule] = useState<DailyPrayerSchedule | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getPrayerSchedule()
      .then((next) => {
        if (active) {
          setSchedule(next);
        }
      })
      .catch((caught: unknown) => {
        if (active) {
          setError(apiMessage(caught));
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const next = schedule ? findNextPrayer(schedule.prayers, now) : null;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  return (
    <Screen topInset>
      <PageHeader title="Namaz" subtitle={schedule?.city ?? ''} />
      {error ? <AppText variant="meta">{error}</AppText> : null}
      {!schedule || !next ? (
        error ? null : <AppText variant="meta">Loading…</AppText>
      ) : (
        <View style={styles.hero}>
          <Text style={styles.name}>{prayerLabel(next.prayer.name)}</Text>
          <Text style={styles.clock}>{formatClock(next.prayer.time)}</Text>
          <AppText variant="meta">{formatPrayerLead(next)}</AppText>
        </View>
      )}
      {schedule && next
        ? schedule.prayers.map((prayer) => {
            const active = prayer.name === next.prayer.name;
            const passed = !active && (next.isTomorrow || clockToMinutes(prayer.time) < nowMinutes);
            return <PrayerLine key={prayer.name} active={active} passed={passed} prayer={prayer} />;
          })
        : null}
    </Screen>
  );
}
