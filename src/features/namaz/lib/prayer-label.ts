import type { PrayerName } from '@/types';

const labels: Record<PrayerName, string> = {
  fajr: 'Fajr',
  dhuhr: 'Dhuhr',
  asr: 'Asr',
  maghrib: 'Maghrib',
  isha: 'Isha',
};

export function prayerLabel(name: PrayerName): string {
  return labels[name];
}
