import type { PrayerTime } from './prayer-time.type';

export type NextPrayer = {
  prayer: PrayerTime;
  minutesUntil: number;
  isTomorrow: boolean;
};
