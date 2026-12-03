import type { VisitActivity } from './visit-activity.type';

export type Visit = {
  id: string;
  qabarId: string;
  /** Calendar day, `YYYY-MM-DD`. */
  visitedOn: string;
  activity: VisitActivity;
  note: string;
};
