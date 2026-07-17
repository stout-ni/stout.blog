import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../../types";

export const textHandler: BentoHandler = defineHandler<"text">(
  (item): item is BentoTypeOf<"text"> => item.type === "text",
  async ({ content }) => {
    return {
      description: content,
    };
  },
);
