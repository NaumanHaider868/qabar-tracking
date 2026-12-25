import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { AppIcon, AppText, RoundButton } from '@/components/shared';
import { useScreenInsets } from '@/hooks/use-screen-insets';
import { apiMessage, getReading, getSurah, saveReading } from '@/lib/api';
import { colors } from '@/theme';
import type { Surah } from '@/types';

import { styles } from './quran-reader-screen.styles';

type QuranReaderScreenProps = {
  surahId: string | undefined;
};

export function QuranReaderScreen({ surahId }: QuranReaderScreenProps) {
  const insets = useScreenInsets();
  const [surah, setSurah] = useState<Surah | null>(null);
  const [ayahNumber, setAyahNumber] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!surahId) {
      return;
    }
    let active = true;
    Promise.all([getSurah(surahId), getReading()])
      .then(([nextSurah, reading]) => {
        if (!active) {
          return;
        }
        setSurah(nextSurah);
        setAyahNumber(reading.surahId === nextSurah.id ? reading.ayahNumber : 1);
        setError(null);
      })
      .catch((caught: unknown) => {
        if (!active) {
          return;
        }
        setError(apiMessage(caught));
      });
    return () => {
      active = false;
    };
  }, [surahId]);

  useEffect(() => {
    if (!surah) {
      return;
    }
    void saveReading({ surahId: surah.id, ayahNumber }).catch((caught: unknown) => {
      setError(apiMessage(caught));
    });
  }, [ayahNumber, surah]);

  useEffect(() => {
    if (!playing || !surah) {
      return;
    }
    const timer = setInterval(() => {
      setAyahNumber((current) => {
        if (current >= surah.ayahs.length) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, [playing, surah]);

  if (!surahId || !surah) {
    return (
      <View
        style={[
          styles.root,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom, paddingHorizontal: 22 },
        ]}>
        <AppText variant="title">
          {error ?? (surahId ? 'Loading…' : 'This surah is not in the reading list.')}
        </AppText>
      </View>
    );
  }

  const ayah = surah.ayahs.find((item) => item.number === ayahNumber) ?? surah.ayahs[0];

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8, paddingBottom: insets.bottom }]}>
      <View style={styles.top}>
        <RoundButton accessibilityLabel="Back" icon="back" onPress={() => router.back()} />
        <View style={styles.topCopy}>
          <AppText variant="title">{surah.englishName}</AppText>
          <AppText style={styles.meaning} variant="meta">
            {surah.meaning} · {surah.ayahs.length} verses
          </AppText>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {surah.ayahs.map((item) => {
          const selected = item.number === ayahNumber;
          return (
            <Pressable
              key={item.number}
              onPress={() => setAyahNumber(item.number)}
              style={[styles.ayah, selected && styles.ayahOn]}>
              <Text style={styles.arabic}>{item.arabic}</Text>
              <View style={[styles.badge, selected && styles.badgeOn]}>
                <Text style={[styles.badgeText, selected && styles.badgeTextOn]}>{item.number}</Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      {ayah ? <Text style={styles.translation}>{ayah.translation}</Text> : null}
      {error ? <AppText variant="meta">{error}</AppText> : null}

      <View style={styles.player}>
        <Pressable
          accessibilityLabel={playing ? 'Pause' : 'Play'}
          accessibilityRole="button"
          onPress={() => {
            if (!playing && ayahNumber >= surah.ayahs.length) {
              setAyahNumber(1);
            }
            setPlaying((current) => !current);
          }}
          style={styles.play}>
          <AppIcon name={playing ? 'pause' : 'play'} size={18} tintColor={colors.sky} />
        </Pressable>
        <View style={styles.playerCopy}>
          <Text style={styles.playerTitle}>
            Verse {ayahNumber} of {surah.ayahs.length}
          </Text>
          <Text style={styles.playerMeta}>{surah.englishName} · Reading</Text>
        </View>
        <Pressable
          accessibilityLabel="Last verse"
          accessibilityRole="button"
          onPress={() => setAyahNumber(surah.ayahs.length)}>
          <AppIcon name="next" size={20} tintColor={colors.onSky} />
        </Pressable>
      </View>
    </View>
  );
}
