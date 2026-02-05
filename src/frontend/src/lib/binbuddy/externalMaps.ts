import type { Location } from '../../backend';
import type { OriginData } from '../../App';

/**
 * Generate a URL to open external maps application with directions
 * Uses Google Maps URL scheme which works across platforms
 */
export function generateExternalMapsUrl(origin: OriginData, destination: Location): string {
  const originLat = parseFloat(origin.latitude);
  const originLng = parseFloat(origin.longitude);

  // Google Maps directions URL
  return `https://www.google.com/maps/dir/?api=1&origin=${originLat},${originLng}&destination=${destination.latitude},${destination.longitude}`;
}

/**
 * Generate a URL to view a single location on external maps
 */
export function generateLocationUrl(location: Location): string {
  return `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;
}
