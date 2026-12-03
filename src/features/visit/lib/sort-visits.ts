import type { Visit } from '@/types';

export function visitsNewestFirst(visits: Visit[]): Visit[] {
  return [...visits].sort((left, right) => {
    if (left.visitedOn === right.visitedOn) {
      return 0;
    }
    return left.visitedOn < right.visitedOn ? 1 : -1;
  });
}
