import type { BentoHandler, BentoHandlerExecute, BentoHandlerMatch, BentoType } from "../types";

export const defineHandler = <T extends BentoType>(
  match: BentoHandlerMatch<T>,
  execute: BentoHandlerExecute<T>,
): BentoHandler => ({
  match: match as BentoHandler["match"],
  execute: execute as BentoHandler["execute"],
});
