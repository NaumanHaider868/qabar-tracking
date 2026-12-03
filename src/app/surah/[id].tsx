import { useLocalSearchParams } from 'expo-router';

import { QuranReaderScreen } from '@/features/quran';
import { singleParam } from '@/lib/route-param';

export default function SurahRoute() {
  const params = useLocalSearchParams<{ id: string }>();
  return <QuranReaderScreen surahId={singleParam(params.id)} />;
}
