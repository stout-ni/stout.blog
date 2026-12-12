import { uniqueId } from "lodash-es";

import { BentoGrid, BentoCard, BentoCardProps } from "@/core/components/ui/bento-grid";

import { getLocale } from "../locale";
import { registry } from "./registry";

import type { BentoRawItem } from "./types";

export interface BentoProps {
  className?: string;
  config: BentoRawItem[];
  lang: string;
}

export const Bento = async ({ className, config, lang }: BentoProps) => {
  const locale = await getLocale(lang);

  return (
    <BentoGrid className={className}>
      {config.map(async (item) => {
        const { title, titleKey, description, descriptionKey, icon, iconColor, textColor, rowSpan, colSpan } = item;
        const Icon = icon ? await import(`@/core/components/icons/${icon}.svg`).then((mod) => mod.default) : undefined;

        const commonProps: Partial<BentoCardProps> = {
          icon: Icon,
          name: titleKey ? (locale?.[titleKey as keyof typeof locale] ?? title) : title,
          description: descriptionKey ? (locale?.[descriptionKey as keyof typeof locale] ?? description) : description,
          className: `row-span-${rowSpan} col-span-${colSpan}`,
          href: item.type === "link" ? item.url : undefined,
          iconColor,
          textColor,
        };

        for (const handler of registry) {
          const result = await handler(item, { lang });
          if (result) {
            return <BentoCard key={uniqueId("bento")} {...commonProps} {...result} />;
          }
        }

        return <BentoCard key={uniqueId("bento")} {...commonProps} />;
      })}
    </BentoGrid>
  );
};
