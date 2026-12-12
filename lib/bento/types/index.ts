import { z } from "zod";

import type { BentoItemSchema } from "./schema";
import type { BentoCardProps } from "@/core/components/ui/bento-grid";
import type { LocaleDictionary } from "@/lib/locale";

export type BentoItemInput = z.input<typeof BentoItemSchema>;
export type BentoRawItem = z.output<typeof BentoItemSchema>;
export type BentoType = BentoRawItem["type"];
export type BentoTypeOf<T extends BentoType> = Extract<BentoRawItem, { type: T }>;

export interface BentoHandlerContext {
  lang: string;
  locale: LocaleDictionary;
}

export type BentoHandlerMatch<T extends BentoType> = (item: BentoRawItem) => item is BentoTypeOf<T>;

export type BentoHandlerExecute<T extends BentoType> = (
  item: BentoTypeOf<T>,
  context: BentoHandlerContext,
) => Promise<Partial<BentoCardProps> | null>;

export interface BentoHandler<T extends BentoType = BentoType> {
  match: (item: BentoRawItem) => item is BentoTypeOf<T>;
  execute: (item: BentoTypeOf<T>, context: BentoHandlerContext) => Promise<Partial<BentoCardProps> | null>;
}
