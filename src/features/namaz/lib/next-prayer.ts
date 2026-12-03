import type { NextPrayer, PrayerTime } from '@/types';

import { clockToMinutes } from '@/lib/format-clock';

export function findNextPrayer(prayers: PrayerTime[], now: Date): NextPrayer {
  const current = now.getHours() * 60 + now.getMinutes();
  const upcoming = prayers.find((prayer) => clockToMinutes(prayer.time) > current);

  if (upcoming) {
    return {
      prayer: upcoming,
      minutesUntil: clockToMinutes(upcoming.time) - current,
      isTomorrow: false,
    };
  }

  const fajr = prayers[0];
  if (!fajr) {
    throw new Error('The namaz schedule has no prayers.');
  }

  return {
    prayer: fajr,
    minutesUntil: 24 * 60 - current + clockToMinutes(fajr.time),
    isTomorrow: true,
  };
}

export function formatPrayerLead(next: NextPrayer): string {
  if (next.isTomorrow) {
    return 'tomorrow';
  }
  if (next.minutesUntil < 1) {
    return 'now';
  }
  if (next.minutesUntil < 60) {
    return `in ${next.minutesUntil}m`;
  }

  const hours = Math.floor(next.minutesUntil / 60);
  const minutes = next.minutesUntil % 60;
  if (minutes === 0) {
    return `in ${hours}h`;
  }
  return `in ${hours}h ${minutes}m`;
}

export function prayerProgress(prayers: PrayerTime[], now: Date): { previous: PrayerTime; progress: number } {
  const next = findNextPrayer(prayers, now);
  const nextIndex = prayers.findIndex((prayer) => prayer.name === next.prayer.name);
  const previous = prayers[(nextIndex - 1 + prayers.length) % prayers.length] ?? next.prayer;
  const start = clockToMinutes(previous.time);
  const end = clockToMinutes(next.prayer.time);
  const current = now.getHours() * 60 + now.getMinutes();
  const span = start >= end ? 24 * 60 - start + end : end - start;
  const elapsed = current >= start ? current - start : current + (24 * 60 - start);
  const progress = span <= 0 ? 0 : elapsed / span;

  return {
    previous,
    progress: Math.min(1, Math.max(0.08, progress)),
  };
}
