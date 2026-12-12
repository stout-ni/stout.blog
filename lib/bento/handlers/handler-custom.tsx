import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const customHandler: BentoHandler = defineHandler<"custom">(
  (item): item is BentoTypeOf<"custom"> => item.type === "custom",
  async ({ component }, context) => {
    const Background = component ? (await import(`@/core/components/custom/${component}`))?.default : undefined;

    return {
      background: Background ? <Background {...context} /> : <></>,
    };
  },
);
