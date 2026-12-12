import { uniqueId } from "lodash-es";

import { BentoGrid, BentoCard, BentoCardProps } from "@/core/components/ui/bento-grid";

import { registry } from "./registry";

import type { BentoRawItem } from "./types";

export interface BentoProps {
  className?: string;
  config: BentoRawItem[];
  lang: string;
}

export const Bento = async ({ className, config, lang }: BentoProps) => (
  <BentoGrid className={className}>
    {config.map(async (item) => {
      const { title, description, icon, iconColor, textColor, rowSpan, colSpan } = item;
      const Icon = icon ? await import(`@/core/components/icons/${icon}.svg`).then((mod) => mod.default) : undefined;
      const defaults: Partial<BentoCardProps> = {
        icon: Icon,
        name: title,
        description,
        className: `row-span-${rowSpan} col-span-${colSpan}`,
        href: item.type === "link" ? item.url : undefined,
        iconColor,
        textColor,
      };

      for (const handler of registry) {
        const result = await handler(item, { lang });
        if (result) {
          return <BentoCard key={uniqueId("bento")} {...defaults} {...result} />;
        }
      }

      return <BentoCard key={uniqueId("bento")} {...defaults} />;
    })}
  </BentoGrid>
);
