import type { Surah } from '@/types';

import { surahsMock } from '../data';

export function findSurah(surahId: string | undefined): Surah | undefined {
  if (!surahId) {
    return undefined;
  }
  return surahsMock.find((surah) => surah.id === surahId);
}
