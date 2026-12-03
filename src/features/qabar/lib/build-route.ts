import type { Qabar, RouteStep } from '@/types';

export function buildRoute(qabar: Qabar): RouteStep[] {
  const placeParts = [
    qabar.section ? `Section ${qabar.section}` : '',
    qabar.row ? `Row ${qabar.row}` : '',
  ].filter(Boolean);

  return [
    {
      id: `${qabar.id}-start`,
      title: 'Start from home',
      detail: 'A sample point in Karachi, until the app can use your location.',
    },
    {
      id: `${qabar.id}-gate`,
      title: qabar.cemeteryName || 'The grave',
      detail: 'Saved from where you were standing.',
    },
    {
      id: `${qabar.id}-way`,
      title: 'Once you are inside',
      detail: qabar.landmark || 'Use the saved location to come back here.',
    },
    {
      id: `${qabar.id}-plot`,
      title: qabar.plot ? `Plot ${qabar.plot}` : 'The stone',
      detail: placeParts.join(' · '),
    },
  ];
}
