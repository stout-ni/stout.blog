import { uniqueId } from "lodash-es";

import { BentoGrid, BentoCard, BentoCardProps } from "@/components/ui/bento-grid";

import { registry } from "./core";

import type { BentoRawItem } from "./types";

export interface BentoProps {
  className?: string;
  config: BentoRawItem[];
}

export const Bento = async ({ className, config }: BentoProps) => (
  <BentoGrid className={className}>
    {config.map(async (item) => {
      const defaults: Partial<BentoCardProps> = {
        className: `row-span-${item.rowSpan} col-span-${item.colSpan}`,
        href: item.type === "link" ? item.url : undefined,
      };

      for (const handler of registry) {
        const result = await handler(item);

        if (result) {
          return <BentoCard key={uniqueId("bento")} {...defaults} {...result} />;
        }
      }

      return <BentoCard key={uniqueId("bento")} {...defaults} />;
    })}
  </BentoGrid>
);
