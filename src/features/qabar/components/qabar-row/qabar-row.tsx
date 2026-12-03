import { router, type Href } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/shared';
import { activityLabel } from '@/features/visit/lib/activity-label';
import { visitsNewestFirst } from '@/features/visit/lib/sort-visits';
import { formatVisitDate } from '@/lib/format-date';
import { useApp } from '@/state';
import type { Qabar } from '@/types';

import { relationshipLabel } from '../../lib/relationship-label';
import { styles } from './qabar-row.styles';

type QabarRowProps = {
  qabar: Qabar;
};

export function QabarRow({ qabar }: QabarRowProps) {
  const { visits } = useApp();
  const lastVisit = visitsNewestFirst(visits.filter((visit) => visit.qabarId === qabar.id))[0];
  const place = [relationshipLabel(qabar.relationship), qabar.cemeteryName].filter(Boolean).join(' · ');
  const when = qabar.passedOn ? formatVisitDate(qabar.passedOn) : '';
  const lastVisitText = lastVisit
    ? `Last visit · ${formatVisitDate(lastVisit.visitedOn)} · ${activityLabel(lastVisit.activity)}`
    : 'No visit yet';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/qabar/${qabar.id}` as Href)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.main}>
        <AppText variant="name">{qabar.fullName}</AppText>
        <AppText variant="meta">{place}</AppText>
        {when ? <AppText variant="meta">{when}</AppText> : null}
        <AppText variant="meta">{lastVisitText}</AppText>
      </View>
    </Pressable>
  );
}
