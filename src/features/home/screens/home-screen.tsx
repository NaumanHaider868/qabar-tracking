import { router, useFocusEffect, type Href } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";

import { AppText, RoundButton, Screen } from "@/components/shared";
import { PrayerLine } from "@/features/namaz/components/prayer-line";
import {
    findNextPrayer,
    formatPrayerLead,
    prayerProgress,
} from "@/features/namaz/lib/next-prayer";
import { prayerLabel } from "@/features/namaz/lib/prayer-label";
import { useNow } from "@/hooks/use-now";
import { apiMessage, getPrayerSchedule, getReading } from "@/lib/api";
import { clockToMinutes, formatClock } from "@/lib/format-clock";
import { formatDayMonth, greetingFor } from "@/lib/format-date";
import { useSession } from "@/state";
import type { DailyPrayerSchedule, ReadingProgress } from "@/types";

import { styles } from "./home-screen.styles";

export function HomeScreen() {
  const now = useNow();
  const { signOut } = useSession();
  const [schedule, setSchedule] = useState<DailyPrayerSchedule | null>(null);
  const [reading, setReading] = useState<ReadingProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      Promise.all([getPrayerSchedule(), getReading()])
        .then(([nextSchedule, nextReading]) => {
          if (!active) {
            return;
          }
          setSchedule(nextSchedule);
          setReading(nextReading);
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
    }, []),
  );

  const next = schedule ? findNextPrayer(schedule.prayers, now) : null;
  const progress =
    schedule && next ? prayerProgress(schedule.prayers, now) : null;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  async function logout() {
    if (signingOut) return;
    setSigningOut(true);
    setError(null);
    try {
      await signOut();
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Could not sign out. Please try again.",
      );
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <Screen bottomInset={false} topInset>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{greetingFor(now)}</Text>
          <Text style={styles.date}>{formatDayMonth(now)}</Text>
          <AppText
            onPress={signingOut ? undefined : () => void logout()}
            variant="meta"
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </AppText>
        </View>
        <RoundButton
          accessibilityLabel="Visit history"
          icon="bell"
          onPress={() => router.navigate("/visits" as Href)}
        />
      </View>

      {error ? <AppText variant="meta">{error}</AppText> : null}
      {!error && (!schedule || !next || !progress) ? (
        <AppText variant="meta">Loading…</AppText>
      ) : schedule && next && progress ? (
        <View style={styles.hero}>
          <View pointerEvents="none" style={styles.pattern}>
            <View style={styles.diamond} />
            <View style={styles.diamondInner} />
          </View>
          <Text style={styles.kicker}>NEXT PRAYER</Text>
          <View style={styles.heroRow}>
            <Text style={styles.heroName}>{prayerLabel(next.prayer.name)}</Text>
            <View>
              <Text style={styles.heroTime}>
                {formatClock(next.prayer.time)}
              </Text>
              <Text style={styles.heroLead}>{formatPrayerLead(next)}</Text>
            </View>
          </View>
          <View style={styles.track}>
            <View
              style={[
                styles.fill,
                { width: `${Math.round(progress.progress * 100)}%` },
              ]}
            />
          </View>
          <View style={styles.ends}>
            <Text style={styles.endLabel}>
              {prayerLabel(progress.previous.name)}{" "}
              {formatClock(progress.previous.time)}
            </Text>
            <Text style={styles.endLabel}>
              {prayerLabel(next.prayer.name)} {formatClock(next.prayer.time)}
            </Text>
          </View>
        </View>
      ) : null}

      {schedule && next ? (
        <>
          <Text style={styles.section}>Today’s prayers</Text>
          {schedule.prayers.map((prayer) => {
            const active = prayer.name === next.prayer.name;
            const passed =
              !active &&
              (next.isTomorrow || clockToMinutes(prayer.time) < nowMinutes);
            return (
              <PrayerLine
                key={prayer.name}
                active={active}
                passed={passed}
                prayer={prayer}
              />
            );
          })}
        </>
      ) : null}

      {reading ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push(`/surah/${reading.surahId}` as Href)}
          style={styles.ayah}
        >
          <Text style={styles.ayahKicker}>AYAH OF THE DAY</Text>
          <Text style={styles.ayahArabic}>{reading.arabic}</Text>
          <View style={styles.ayahFoot}>
            <AppText style={styles.ayahTranslation} variant="meta">
              {reading.translation}
            </AppText>
            <Text style={styles.ayahRef}>
              {reading.surahNumber}:{reading.ayahNumber}
            </Text>
          </View>
        </Pressable>
      ) : null}
    </Screen>
  );
}
