import type { Qabar } from '@/types';

import { cemeteryPresetsMock } from './cemetery-presets.mock';

function preset(id: string) {
  const cemetery = cemeteryPresetsMock.find((item) => item.id === id);
  if (!cemetery) {
    throw new Error(`Missing cemetery preset ${id}`);
  }
  return cemetery;
}

const miani = preset('miani');
const mewaShah = preset('mewa-shah');
const paposh = preset('paposh');
const pechs = preset('pechs');

export const qabarsMock: Qabar[] = [
  {
    id: 'qabar-abdul',
    fullName: 'Abdul Rahman Khan',
    relationship: 'father',
    cemeteryName: miani.name,
    section: 'B',
    row: '3',
    plot: '14',
    landmark:
      'Enter from the north gate. The water tap is on your left. His stone is in row 3, under the old neem.',
    passedOn: '2019-03-12',
    note: 'He asked to be visited on Fridays, if the family could manage it.',
    coordinates: miani.coordinates,
  },
  {
    id: 'qabar-fatima',
    fullName: 'Fatima Bibi',
    relationship: 'mother',
    cemeteryName: mewaShah.name,
    section: 'A',
    row: '1',
    plot: '6',
    landmark:
      'Through the courtyard of the small masjid, then the second lane. White marble, a little higher than the stones beside it.',
    passedOn: '2022-11-04',
    note: 'She liked Surah Rahman. Read it if you have the time.',
    coordinates: mewaShah.coordinates,
  },
  {
    id: 'qabar-ismail',
    fullName: 'Hafiz Ismail',
    relationship: 'grandparent',
    cemeteryName: paposh.name,
    section: 'D',
    row: '8',
    plot: '2',
    landmark:
      'Follow the boundary wall until you see the green cloth. He is the second stone in that row.',
    passedOn: '2008-07-19',
    note: 'The children know this path. Take them if you forget the wall.',
    coordinates: paposh.coordinates,
  },
  {
    id: 'qabar-ayesha',
    fullName: 'Ayesha Khan',
    relationship: 'sibling',
    cemeteryName: pechs.name,
    section: 'C',
    row: '2',
    plot: '9',
    landmark:
      'The gate faces the lane with the flower stall. Her stone is near the front. You do not need to walk deep in.',
    passedOn: '2024-01-28',
    note: 'We usually come after Fajr, when the lane is quiet.',
    coordinates: pechs.coordinates,
  },
];
