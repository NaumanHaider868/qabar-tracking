import { router, type Href } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { AppText } from '@/components/shared';
import type { Surah } from '@/types';

import { styles } from './surah-row.styles';

type SurahRowProps = {
  surah: Surah;
};

export function SurahRow({ surah }: SurahRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/surah/${surah.id}` as Href)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.badge}>
        <Text style={styles.number}>{surah.number}</Text>
      </View>
      <View style={styles.copy}>
        <AppText variant="name">{surah.englishName}</AppText>
        <Text style={styles.arabic}>{surah.arabicName}</Text>
        <AppText variant="meta">
          {surah.meaning} · {surah.ayahs.length} ayahs
        </AppText>
      </View>
    </Pressable>
  );
}
