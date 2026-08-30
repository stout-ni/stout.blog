import customBentoRegistry from "@/core/features/custom-bento";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const customHandler: BentoHandler = defineHandler<"custom">(
  (item): item is BentoTypeOf<"custom"> => item.type === "custom",
  async ({ title, description, component }) => {
    const Background =
      component in customBentoRegistry
        ? (customBentoRegistry[component as keyof typeof customBentoRegistry] as React.ComponentType | undefined)
        : undefined;

    return {
      name: title,
      description,
      background: Background ? <Background /> : <></>,
    };
  },
);
