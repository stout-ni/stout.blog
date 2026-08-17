import { isNumber } from "lodash-es";

import { Map, MapMarker, MarkerContent } from "@/core/components/ui/map";
import { hasValidPrefix } from "@/lib/utils";

import { defineHandler } from "../helpers/factory";
import { extractGoogleMapsCoordinates } from "../helpers/map";

import type { BentoHandler, BentoTypeOf } from "../types";

export const coordinatesHandler: BentoHandler = defineHandler<"link">(
  (item): item is BentoTypeOf<"link"> =>
    item.type === "link" && hasValidPrefix(item.url, ["maps.google.com", "www.google.com/maps"]),
  async (item) => {
    const { longitude, latitude, zoom } = extractGoogleMapsCoordinates(item.url) || {};

    const hasCoordinates = isNumber(longitude) && isNumber(latitude);

    return {
      background: (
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
      ),
    };
  },
);
