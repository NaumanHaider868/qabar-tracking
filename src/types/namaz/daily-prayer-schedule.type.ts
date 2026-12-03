import type { PrayerTime } from './prayer-time.type';

export type DailyPrayerSchedule = {
  city: string;
  note: string;
  prayers: PrayerTime[];
};
