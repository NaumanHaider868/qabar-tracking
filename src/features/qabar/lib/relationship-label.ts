import type { QabarRelationship } from '@/types';

const labels: Record<QabarRelationship, string> = {
  father: 'Father',
  mother: 'Mother',
  spouse: 'Spouse',
  child: 'Child',
  sibling: 'Sibling',
  grandparent: 'Grandparent',
  relative: 'Relative',
  friend: 'Friend',
  other: 'Other',
};

export const relationshipOptions = Object.keys(labels) as QabarRelationship[];

export function relationshipLabel(relationship: QabarRelationship): string {
  return labels[relationship];
}
