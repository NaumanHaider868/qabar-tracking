import type { Coordinates, Journey } from '@/types';

import { currentPlaceMock } from '../data';

function distanceMeters(from: Coordinates, to: Coordinates): number {
  const earthRadius = 6371000;
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const latitudeDelta = toRadians(to.latitude - from.latitude);
  const longitudeDelta = toRadians(to.longitude - from.longitude);
  const fromLatitude = toRadians(from.latitude);
  const toLatitude = toRadians(to.latitude);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(fromLatitude) * Math.cos(toLatitude) * Math.sin(longitudeDelta / 2) ** 2;

  return 2 * earthRadius * Math.asin(Math.min(1, Math.sqrt(haversine)));
}

export function journeyTo(coordinates: Coordinates): Journey {
  const meters = Math.round(distanceMeters(currentPlaceMock, coordinates));

  if (meters <= 1800) {
    return {
      meters,
      minutes: Math.max(6, Math.round(meters / 75)),
      mode: 'walk',
    };
  }

  return {
    meters,
    minutes: Math.max(8, Math.round(meters / 500)),
    mode: 'drive',
  };
}

export function formatJourney(journey: Journey): string {
  const distance =
    journey.meters < 1000
      ? `${Math.max(10, Math.round(journey.meters / 10) * 10)} m`
      : `${(journey.meters / 1000).toFixed(1)} km`;
  const mode = journey.mode === 'walk' ? 'walk' : 'by road';
  return `${distance} · ${journey.minutes} min ${mode}`;
}
