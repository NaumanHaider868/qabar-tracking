export type JourneyMode = 'walk' | 'drive';

export type Journey = {
  meters: number;
  minutes: number;
  mode: JourneyMode;
};
