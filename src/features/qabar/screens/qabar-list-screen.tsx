import { router, useFocusEffect, type Href } from 'expo-router';
import { useCallback, useState } from 'react';
import { View } from 'react-native';

import { AppText, PageHeader, RoundButton, Screen, TextField } from '@/components/shared';
import { visitsNewestFirst } from '@/features/visit/lib/sort-visits';
import { apiMessage, listQabars, listVisits } from '@/lib/api';
import type { Qabar, Visit } from '@/types';

import { QabarRow } from '../components/qabar-row';
import { styles } from './qabar-list-screen.styles';

export function QabarListScreen() {
  const [qabars, setQabars] = useState<Qabar[] | null>(null);
  const [visits, setVisits] = useState<Visit[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useFocusEffect(
    useCallback(() => {
      let active = true;
      Promise.all([listQabars(), listVisits()])
        .then(([nextQabars, nextVisits]) => {
          if (!active) {
            return;
          }
          setQabars(nextQabars);
          setVisits(nextVisits);
          setError(null);
        })
        .catch((caught: unknown) => {
          if (!active) {
            return;
          }
          setError(apiMessage(caught));
        });
      return () => {
        active = false;
      };
    }, []),
  );

  const needle = query.trim().toLowerCase();
  const visible = (qabars ?? []).filter((qabar) => {
    if (!needle) {
      return true;
    }
    return [qabar.fullName, qabar.cemeteryName, qabar.plot, qabar.landmark].join(' ').toLowerCase().includes(needle);
  });

  return (
    <Screen bottomInset={false} topInset>
      <PageHeader
        action={
          <RoundButton
            accessibilityLabel="Add a grave"
            icon="add"
            onPress={() => router.push('/qabar/add' as Href)}
          />
        }
        eyebrow="Places you keep"
        subtitle="The way back, written down."
        title="Graves"
      />
      <View style={styles.search}>
        <TextField
          autoCapitalize="none"
          label="Find a grave"
          onChangeText={setQuery}
          placeholder="Name or place"
          value={query}
        />
      </View>
      {error ? <AppText variant="meta">{error}</AppText> : null}
      {!qabars || !visits ? (
        <AppText variant="meta">Loading…</AppText>
      ) : visible.length === 0 ? (
        <AppText variant="meta">
          {qabars.length === 0
            ? 'No graves yet. Add a place while you still remember the way.'
            : 'Nothing matches that search.'}
        </AppText>
      ) : (
        visible.map((qabar) => (
          <QabarRow
            key={qabar.id}
            lastVisit={visitsNewestFirst(visits.filter((visit) => visit.qabarId === qabar.id))[0] ?? null}
            qabar={qabar}
          />
        ))
      )}
    </Screen>
  );
}
