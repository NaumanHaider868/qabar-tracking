import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { AppText, PageHeader, Screen } from '@/components/shared';
import { apiMessage, listVisits } from '@/lib/api';
import type { Visit } from '@/types';

import { VisitEntry } from '../components/visit-entry';
import { visitsNewestFirst } from '../lib/sort-visits';

export function VisitHistoryScreen() {
  const [visits, setVisits] = useState<Visit[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      listVisits()
        .then((next) => {
          if (!active) {
            return;
          }
          setVisits(next);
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

  const ordered = visits ? visitsNewestFirst(visits) : [];

  return (
    <Screen bottomInset={false} topInset>
      <PageHeader eyebrow="Graveyard" subtitle="Each time you went, and what you did there." title="Visits" />
      {error ? <AppText variant="meta">{error}</AppText> : null}
      {!visits ? (
        <AppText variant="body">Loading…</AppText>
      ) : ordered.length === 0 ? (
        <AppText variant="body">No visits yet. Open a grave and mark that you were there.</AppText>
      ) : (
        ordered.map((visit) => (
          <VisitEntry
            key={visit.id}
            cemeteryName={visit.cemeteryName}
            qabarName={visit.qabarName || 'Grave no longer saved'}
            visit={visit}
          />
        ))
      )}
    </Screen>
  );
}
