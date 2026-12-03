import type { PrayerName } from './prayer-name.type';

export type PrayerTime = {
  name: PrayerName;
  /** 24-hour clock, `HH:mm`. */
  time: string;
};
