import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { AppText, PrimaryButton, RoundButton, Screen, SectionHeading, TextField } from '@/components/shared';
import { formatVisitDate, todayIso } from '@/lib/format-date';
import { useApp } from '@/state';

import { RoutePanel } from '../components/route-panel';
import { relationshipLabel } from '../lib/relationship-label';
import { styles } from './qabar-detail-screen.styles';

type QabarDetailScreenProps = {
  qabarId: string | undefined;
};

export function QabarDetailScreen({ qabarId }: QabarDetailScreenProps) {
  const { qabars, visits, memories, addVisit, addMemory } = useApp();
  const [memory, setMemory] = useState('');
  const qabar = qabars.find((item) => item.id === qabarId);
  const today = todayIso();

  if (!qabar) {
    return (
      <Screen topInset>
        <AppText variant="title">This grave is not in your list.</AppText>
      </Screen>
    );
  }

  const visitedToday = visits.some(
    (visit) => visit.qabarId === qabar.id && visit.activity === 'ziyarah' && visit.visitedOn === today,
  );
  const recitedToday = visits.some(
    (visit) => visit.qabarId === qabar.id && visit.activity === 'quran' && visit.visitedOn === today,
  );
  const place = [
    qabar.section ? `Section ${qabar.section}` : '',
    qabar.row ? `Row ${qabar.row}` : '',
    qabar.plot ? `Plot ${qabar.plot}` : '',
  ]
    .filter(Boolean)
    .join(' · ');
  const graveMemories = memories.filter((item) => item.qabarId === qabar.id);

  return (
    <Screen
      header={
        <View style={styles.top}>
          <RoundButton accessibilityLabel="Back" icon="back" onPress={() => router.back()} />
          <View style={styles.topCopy}>
            <AppText variant="meta">
              {relationshipLabel(qabar.relationship)}
              {qabar.passedOn ? ` · ${formatVisitDate(qabar.passedOn)}` : ''}
            </AppText>
            <AppText numberOfLines={1} variant="title">
              {qabar.fullName}
            </AppText>
          </View>
        </View>
      }
      topInset>
      <View style={styles.place}>
        <AppText variant="title">{qabar.cemeteryName || 'Saved location'}</AppText>
        {place ? <AppText variant="body">{place}</AppText> : null}
      </View>

      <View style={styles.block}>
        <SectionHeading title="Route" />
        <RoutePanel qabar={qabar} />
      </View>

      {qabar.note ? (
        <View style={styles.block}>
          <SectionHeading title="A note" />
          <View style={styles.note}>
            <AppText variant="body">{qabar.note}</AppText>
          </View>
        </View>
      ) : null}

      <View style={styles.block}>
        <SectionHeading title="Memories" />
        {graveMemories.length === 0 ? (
          <AppText variant="meta">Nothing written yet. Add one you shared with them.</AppText>
        ) : (
          graveMemories.map((item) => (
            <View key={item.id} style={styles.memory}>
              <AppText variant="meta">{formatVisitDate(item.rememberedOn)}</AppText>
              <AppText variant="body">{item.body}</AppText>
            </View>
          ))
        )}
        <TextField
          label="Add a memory"
          multiline
          onChangeText={setMemory}
          placeholder="A day, a habit, something only you remember."
          value={memory}
        />
        <PrimaryButton
          label="Save memory"
          onPress={() => {
            if (!memory.trim()) {
              return;
            }
            addMemory({ qabarId: qabar.id, body: memory });
            setMemory('');
          }}
          tone="quiet"
        />
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          disabled={visitedToday}
          label={visitedToday ? 'Visit saved for today' : 'I visited today'}
          onPress={() =>
            addVisit({
              qabarId: qabar.id,
              activity: 'ziyarah',
              note: 'Marked a visit from the grave page.',
            })
          }
          tone="quiet"
        />
        <PrimaryButton
          disabled={recitedToday}
          label={recitedToday ? 'Recitation saved for today' : 'I recited Quran here'}
          onPress={() =>
            addVisit({
              qabarId: qabar.id,
              activity: 'quran',
              note: 'Marked a recitation at this grave.',
            })
          }
          tone="quiet"
        />
      </View>
    </Screen>
  );
}
