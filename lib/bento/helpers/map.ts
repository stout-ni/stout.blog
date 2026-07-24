export interface Coordinates {
  latitude: number;
  longitude: number;
  zoom?: number;
}

/**
 * Extracts latitude, longitude, and an optional zoom level from a Google Maps URL.
 *
 * @param url - The URL string to parse.
 * @returns An object with { latitude, longitude, zoom } or null if no match.
 */
export const extractGoogleMapsCoordinates = (url: string): Coordinates | null => {
  // Pattern 1: Matches the standard path format -> @latitude, longitude, zoom
  // e.g., @40.7128,-74.0060,15z or @40.7128,-74.0060
  const pathRegex = /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?:,(\d+(?:\.\d+)?)z)?/;
  const pathMatch = url.match(pathRegex);

  if (pathMatch) {
    return {
      latitude: parseFloat(pathMatch[1]),
      longitude: parseFloat(pathMatch[2]),
      zoom: pathMatch[3] ? parseFloat(pathMatch[3]) : undefined,
    };
  }

  // Pattern 2: Matches the legacy/query parameter format -> ll=latitude,longitude
  // e.g., ?ll=40.7128,-74.0060&z=15
  const llRegex = /[?&]ll=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/;
  const zoomRegex = /[?&]z=(\d+(?:\.\d+)?)/;

  const llMatch = url.match(llRegex);

  if (llMatch) {
    const zoomMatch = url.match(zoomRegex);
    return {
      latitude: parseFloat(llMatch[1]),
      longitude: parseFloat(llMatch[2]),
      zoom: zoomMatch ? parseFloat(zoomMatch[1]) : undefined,
    };
  }

  // Fallback: Generic comma-separated coordinates anywhere in the path
  const genericRegex = /(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)(?:,(\d+(?:\.\d+)?)z)?/;
  const genericMatch = url.match(genericRegex);

  if (genericMatch) {
    return {
      latitude: parseFloat(genericMatch[1]),
      longitude: parseFloat(genericMatch[2]),
      zoom: genericMatch[3] ? parseFloat(genericMatch[3]) : undefined,
    };
  }

  return null;
};
