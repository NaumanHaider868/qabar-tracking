import { AppText, PageHeader, Screen } from '@/components/shared';
import { useApp } from '@/state';

import { VisitEntry } from '../components/visit-entry';
import { visitsNewestFirst } from '../lib/sort-visits';

export function VisitHistoryScreen() {
  const { visits, qabars } = useApp();
  const ordered = visitsNewestFirst(visits);

  return (
    <Screen bottomInset={false} topInset>
      <PageHeader eyebrow="Graveyard" subtitle="Each time you went, and what you did there." title="Visits" />
      {ordered.length === 0 ? (
        <AppText variant="body">No visits yet. Open a grave and mark that you were there.</AppText>
      ) : (
        ordered.map((visit) => {
          const qabar = qabars.find((item) => item.id === visit.qabarId);
          return (
            <VisitEntry
              key={visit.id}
              cemeteryName={qabar?.cemeteryName ?? ''}
              qabarName={qabar?.fullName ?? 'Grave no longer saved'}
              visit={visit}
            />
          );
        })
      )}
    </Screen>
  );
}
