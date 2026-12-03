import { PageHeader, Screen } from '@/components/shared';

import { SurahRow } from '../components/surah-row';
import { surahsMock } from '../data';

export function QuranListScreen() {
  return (
    <Screen bottomInset={false} topInset>
      <PageHeader
        eyebrow="Reading"
        subtitle="Short surahs to read beside the grave."
        title="Quran"
      />
      {surahsMock.map((surah) => (
        <SurahRow key={surah.id} surah={surah} />
      ))}
    </Screen>
  );
}
