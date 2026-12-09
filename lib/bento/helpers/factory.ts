import type { BentoType, BentoHandler, BentoHandlerExecute, BentoHandlerMatch } from "../types";

export const defineHandler =
  <T extends BentoType>(match: BentoHandlerMatch<T>, execute: BentoHandlerExecute<T>): BentoHandler =>
  async (item, context) => {
    if (!match(item)) return null;

    return execute(item, context);
  };
