import { router, type Href } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { AppText, RoundButton, Screen } from '@/components/shared';
import { prayerScheduleMock } from '@/features/namaz/data';
import { PrayerLine } from '@/features/namaz/components/prayer-line';
import { findNextPrayer, formatPrayerLead, prayerProgress } from '@/features/namaz/lib/next-prayer';
import { prayerLabel } from '@/features/namaz/lib/prayer-label';
import { surahsMock } from '@/features/quran/data';
import { findSurah } from '@/features/quran/lib/find-surah';
import { useNow } from '@/hooks/use-now';
import { clockToMinutes, formatClock } from '@/lib/format-clock';
import { formatDayMonth, greetingFor } from '@/lib/format-date';
import { useApp } from '@/state';

import { styles } from './home-screen.styles';

export function HomeScreen() {
  const now = useNow();
  const { reading } = useApp();
  const next = findNextPrayer(prayerScheduleMock.prayers, now);
  const { previous, progress } = prayerProgress(prayerScheduleMock.prayers, now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const surah = findSurah(reading.surahId) ?? surahsMock[0];
  const ayah = surah?.ayahs.find((item) => item.number === reading.ayahNumber) ?? surah?.ayahs[0];

  return (
    <Screen bottomInset={false} topInset>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{greetingFor(now)}</Text>
          <Text style={styles.date}>{formatDayMonth(now)}</Text>
        </View>
        <RoundButton
          accessibilityLabel="Visit history"
          icon="bell"
          onPress={() => router.navigate('/visits' as Href)}
        />
      </View>

      <View style={styles.hero}>
        <View pointerEvents="none" style={styles.pattern}>
          <View style={styles.diamond} />
          <View style={styles.diamondInner} />
        </View>
        <Text style={styles.kicker}>NEXT PRAYER</Text>
        <View style={styles.heroRow}>
          <Text style={styles.heroName}>{prayerLabel(next.prayer.name)}</Text>
          <View>
            <Text style={styles.heroTime}>{formatClock(next.prayer.time)}</Text>
            <Text style={styles.heroLead}>{formatPrayerLead(next)}</Text>
          </View>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
        <View style={styles.ends}>
          <Text style={styles.endLabel}>
            {prayerLabel(previous.name)} {formatClock(previous.time)}
          </Text>
          <Text style={styles.endLabel}>
            {prayerLabel(next.prayer.name)} {formatClock(next.prayer.time)}
          </Text>
        </View>
      </View>

      <Text style={styles.section}>Today’s prayers</Text>
      {prayerScheduleMock.prayers.map((prayer) => {
        const active = prayer.name === next.prayer.name;
        const passed = !active && (next.isTomorrow || clockToMinutes(prayer.time) < nowMinutes);
        return <PrayerLine key={prayer.name} active={active} passed={passed} prayer={prayer} />;
      })}

      {surah && ayah ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push(`/surah/${surah.id}` as Href)}
          style={styles.ayah}>
          <Text style={styles.ayahKicker}>AYAH OF THE DAY</Text>
          <Text style={styles.ayahArabic}>{ayah.arabic}</Text>
          <View style={styles.ayahFoot}>
            <AppText style={styles.ayahTranslation} variant="meta">
              {ayah.translation}
            </AppText>
            <Text style={styles.ayahRef}>
              {surah.number}:{ayah.number}
            </Text>
          </View>
        </Pressable>
      ) : null}
    </Screen>
  );
}
