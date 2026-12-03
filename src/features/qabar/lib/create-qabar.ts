import type { Qabar, QabarDraft } from '@/types';

export function createQabar(draft: QabarDraft): Qabar {
  return {
    id: `qabar-${Date.now().toString(36)}`,
    fullName: draft.fullName.trim(),
    relationship: draft.relationship,
    cemeteryName: draft.cemeteryName.trim(),
    section: draft.section.trim(),
    row: draft.row.trim(),
    plot: draft.plot.trim(),
    landmark: draft.landmark.trim(),
    passedOn: draft.passedOn,
    note: draft.note.trim(),
    coordinates: draft.coordinates,
  };
}
