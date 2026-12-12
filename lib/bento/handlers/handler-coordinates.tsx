import { LazyCoordinatesMap } from "@/core/components/custom/lazy-maps";
import { hasValidPrefix } from "@/lib/utils";

import { defineHandler } from "../helpers/factory";
import { extractGoogleMapsCoordinates } from "../helpers/map";

import type { BentoHandler, BentoTypeOf } from "../types";

export const coordinatesHandler: BentoHandler = defineHandler<"link">(
  (item): item is BentoTypeOf<"link"> =>
    item.type === "link" && hasValidPrefix(item.url, ["maps.google.com", "www.google.com/maps"]),
  async (item) => {
    const { longitude, latitude, zoom } = extractGoogleMapsCoordinates(item.url) ?? {};

    return {
      background: <LazyCoordinatesMap longitude={longitude} latitude={latitude} zoom={zoom} />,
    };
  },
);
