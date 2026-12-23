import BusinessCard from "@/core/components/custom/business-card";
import InstantPage from "@/core/components/custom/instant-page";
import Keystone from "@/core/components/custom/keystone";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoHandlerContext, BentoTypeOf } from "../types";
import type { CustomComponentName } from "../types/schema";

type StandardCustomComponent = Exclude<CustomComponentName, "visited-countries">;

const CUSTOM_COMPONENTS: Record<StandardCustomComponent, React.ComponentType<BentoHandlerContext>> = {
  "instant-page": InstantPage,
  keystone: Keystone,
  "business-card": BusinessCard,
};

export const customHandler: BentoHandler = defineHandler<"custom">(
  (item): item is BentoTypeOf<"custom"> => item.type === "custom" && item.component !== "visited-countries",
  async ({ component }, context) => {
    if (component === "visited-countries") return null;

    const Background = CUSTOM_COMPONENTS[component];
    return {
      background: <Background {...context} />,
    };
  },
);
