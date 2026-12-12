import { LazyVisitedCountriesGlobe } from "@/core/components/custom/lazy-maps";
import { TOTAL_COUNTRIES, VISITED_COUNTRIES } from "@/lib/countries";
import { t } from "@/lib/utils";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

const EXPLORED_PERCENTAGE = ((VISITED_COUNTRIES.length / TOTAL_COUNTRIES) * 100).toFixed(2);

export const visitedCountriesHandler: BentoHandler = defineHandler<"custom">(
  (item): item is BentoTypeOf<"custom"> => item.type === "custom" && item.component === "visited-countries",
  async (_, { locale }) => ({
    name: t(locale["visited-countries-title"], {
      x: EXPLORED_PERCENTAGE,
    }),
    description: t(locale["visited-countries-description"], {
      x: VISITED_COUNTRIES.length,
    }),
    background: <LazyVisitedCountriesGlobe />,
  }),
);
