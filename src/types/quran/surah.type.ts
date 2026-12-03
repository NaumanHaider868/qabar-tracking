import type { Ayah } from './ayah.type';

export type Surah = {
  id: string;
  number: number;
  arabicName: string;
  englishName: string;
  meaning: string;
  ayahs: Ayah[];
};
