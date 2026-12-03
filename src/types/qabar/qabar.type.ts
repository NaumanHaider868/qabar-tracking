import type { Coordinates } from '../common';
import type { QabarRelationship } from './qabar-relationship.type';

export type Qabar = {
  id: string;
  fullName: string;
  relationship: QabarRelationship;
  cemeteryName: string;
  section: string;
  row: string;
  plot: string;
  landmark: string;
  passedOn: string | null;
  note: string;
  coordinates: Coordinates;
};
