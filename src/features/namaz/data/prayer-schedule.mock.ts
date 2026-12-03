import type { DailyPrayerSchedule } from '@/types';

export const prayerScheduleMock: DailyPrayerSchedule = {
  city: 'Karachi',
  note: 'Sample times for Karachi. They are not calculated from where you are standing.',
  prayers: [
    { name: 'fajr', time: '05:28' },
    { name: 'dhuhr', time: '12:22' },
    { name: 'asr', time: '15:36' },
    { name: 'maghrib', time: '17:41' },
    { name: 'isha', time: '19:02' },
  ],
};
