import type { VisitActivity } from '@/types';

const labels: Record<VisitActivity, string> = {
  ziyarah: 'Visit',
  quran: 'Recitation',
  dua: 'Dua',
  cleaning: 'Tending the grave',
};

export function activityLabel(activity: VisitActivity): string {
  return labels[activity];
}
