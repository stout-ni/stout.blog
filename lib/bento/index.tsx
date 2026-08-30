import { uniqueId } from "lodash-es";

import { BentoGrid, BentoCard, BentoCardProps } from "@/core/components/ui/bento-grid";

import { registry } from "./registry";

import type { BentoRawItem } from "./types";

export interface BentoProps {
  className?: string;
  config: BentoRawItem[];
}

export const Bento = async ({ className, config }: BentoProps) => (
  <BentoGrid className={className}>
    {config.map(async (item) => {
      const { color, title, description, icon, rowSpan, colSpan } = item;
      const Icon = icon ? await import(`@/core/components/icons/${icon}.svg`).then((mod) => mod.default) : undefined;
      const defaults: Partial<BentoCardProps> = {
        color,
        icon: Icon,
        name: title,
        description,
        className: `row-span-${rowSpan} col-span-${colSpan}`,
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
