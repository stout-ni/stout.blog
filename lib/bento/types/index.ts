import { z } from "zod";

import type { BentoItemSchema } from "./schema";
import type { BentoCardProps } from "@/core/components/ui/bento-grid";

export type BentoRawItem = z.infer<typeof BentoItemSchema>;
export type BentoType = BentoRawItem["type"];
export type BentoTypeOf<T extends BentoType> = Extract<BentoRawItem, { type: T }>;

export interface BentoResolvedItem<T extends BentoType, V extends any> {
  original: BentoTypeOf<T>;
  payload: V;
}

export type BentoHandler = (item: BentoRawItem) => Promise<Partial<BentoCardProps> | null>;
export type BentoHandlerMatch<T extends BentoType> = (item: BentoRawItem) => item is BentoTypeOf<T>;
export type BentoHandlerExecute<T extends BentoType> = (
  item: BentoTypeOf<T>,
) => Promise<Partial<BentoCardProps> | null>;
