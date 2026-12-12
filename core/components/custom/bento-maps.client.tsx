"use client";

import { Map, MapGeoJSON, MapMarker, MarkerContent } from "@/core/components/ui/map";
import { VISITED_COUNTRIES, WORLD_GEOJSON_URL } from "@/lib/countries";

import type { DataDrivenPropertyValueSpecification, ExpressionSpecification } from "maplibre-gl";

const VISITED_COUNTRIES_FILL_COLOR = [
  "match",
  ["get", "ADM0_A3"] as ExpressionSpecification, // ISO_A3 is -99 for France/Norway, so use ADM0_A3
  ...VISITED_COUNTRIES.flatMap((country) => [country, "#b45309"]),
  "rgba(0,0,0,0)",
] as DataDrivenPropertyValueSpecification<string>;

export interface CoordinatesMapProps {
  longitude?: number;
  latitude?: number;
  zoom?: number;
}

export const CoordinatesMap = ({ longitude, latitude, zoom }: CoordinatesMapProps) => {
  const hasCoordinates =
    typeof longitude === "number" &&
    Number.isFinite(longitude) &&
    typeof latitude === "number" &&
    Number.isFinite(latitude);

  return (
    <Map center={hasCoordinates ? [longitude, latitude] : undefined} zoom={zoom}>
      {hasCoordinates && (
        <MapMarker latitude={latitude} longitude={longitude}>
          <MarkerContent className="relative p-2">
            <div className="relative z-10 size-4 rounded-full bg-primary ring-2 ring-white" />
            <div className="absolute inset-0 size-full animate-marker-pulse rounded-full bg-primary/50" />
          </MarkerContent>
        </MapMarker>
      )}
    </Map>
  );
};

export const VisitedCountriesGlobe = () => (
  <Map className="pointer-events-auto size-full" zoom={1.5} scrollZoom={false} projection={{ type: "globe" }}>
    <MapGeoJSON
      data={WORLD_GEOJSON_URL}
      fillPaint={{
        "fill-color": VISITED_COUNTRIES_FILL_COLOR,
        "fill-opacity": 0.7,
      }}
      linePaint={false}
    />
  </Map>
);
