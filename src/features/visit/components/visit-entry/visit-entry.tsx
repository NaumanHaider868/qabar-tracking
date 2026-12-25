import { router, type Href } from 'expo-router';
import { Pressable } from 'react-native';

import { AppText } from '@/components/shared';
import { formatVisitDate } from '@/lib/format-date';
import type { Visit } from '@/types';

import { activityLabel } from '../../lib/activity-label';
import { styles } from './visit-entry.styles';

type VisitEntryProps = {
  visit: Visit;
  qabarName: string;
  cemeteryName: string;
};

export function VisitEntry({ visit, qabarName, cemeteryName }: VisitEntryProps) {
  const place = cemeteryName ? `${activityLabel(visit.activity)} · ${cemeteryName}` : activityLabel(visit.activity);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/qabar/${visit.qabarId}` as Href)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <AppText variant="meta">{formatVisitDate(visit.visitedOn)}</AppText>
      <AppText variant="name">{qabarName}</AppText>
      <AppText variant="meta">{place}</AppText>
      {visit.note ? <AppText variant="body">{visit.note}</AppText> : null}
    </Pressable>
  );
}
