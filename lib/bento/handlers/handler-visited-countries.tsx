import { Map, MapGeoJSON } from "@/core/components/ui/map";
import { WORLD_GEOJSON } from "@/core/hooks/use-world-data";
import { VISITED_COUNTRIES, TOTAL_COUNTRIES } from "@/lib/countries";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/utils";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";
import type { DataDrivenPropertyValueSpecification, ExpressionSpecification } from "maplibre-gl";

export const visitedCountriesHandler: BentoHandler = defineHandler<"custom">(
  (item): item is BentoTypeOf<"custom"> => item.type === "custom" && item.component === "visited-countries",
  async (_, { lang }) => {
    const locale = await getLocale(lang);

    const fillColor = [
      "match",
      ["get", "ADM0_A3"] as ExpressionSpecification, // ISO_A3 is -99 for France/Norway, so use ADM0_A3
      ...VISITED_COUNTRIES.map((country) => [country, "#b45309"]).flat(),
      "rgba(0,0,0,0)",
    ] as DataDrivenPropertyValueSpecification<string>;

    return {
      name: t(locale["visited-countries-title"], {
        x: ((VISITED_COUNTRIES.length / TOTAL_COUNTRIES) * 100).toFixed(2),
      }),
      description: t(locale["visited-countries-description"], {
        x: VISITED_COUNTRIES.length,
      }),
      background: (
        <Map className="pointer-events-auto size-full" zoom={1.5} scrollZoom={false} projection={{ type: "globe" }}>
          <MapGeoJSON
            data={WORLD_GEOJSON}
            fillPaint={{
              "fill-color": fillColor,
              "fill-opacity": 0.7,
            }}
            linePaint={false}
          />
        </Map>
      ),
    };
  },
);
