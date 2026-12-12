import { BentoCard, BentoGrid, type BentoCardProps } from "@/core/components/ui/bento-grid";

import { getLocale, type LocaleDictionary, type LocaleKey } from "../locale";
import { BENTO_ICONS } from "./icons";
import { resolveBentoHandler } from "./registry";
import { parseBentoConfig } from "./types/schema";

import type { BentoItemInput, BentoRawItem } from "./types";

export interface BentoProps {
  className?: string;
  config: BentoItemInput[];
  lang: string;
}

const resolveTranslation = (locale: LocaleDictionary, key?: string, fallback?: string): string | undefined => {
  if (key && Object.hasOwn(locale, key)) {
    return locale[key as LocaleKey];
  }
  return fallback;
};

const getCardKey = (item: BentoRawItem, index: number): string => item.id ?? `${item.type}-${index}`;

export const Bento = async ({ className, config, lang }: BentoProps) => {
  const [locale, items] = await Promise.all([getLocale(lang), Promise.resolve(parseBentoConfig(config))]);
  const context = { lang, locale };

  const cards = await Promise.all(
    items.map(async (item, index) => {
      const { title, titleKey, description, descriptionKey, icon, iconColor, textColor, rowSpan, colSpan } = item;

      const commonProps: Partial<BentoCardProps> = {
        icon: icon ? BENTO_ICONS[icon] : undefined,
        name: resolveTranslation(locale, titleKey, title),
        description: resolveTranslation(locale, descriptionKey, description),
        className: `row-span-${rowSpan} col-span-${colSpan}`,
        href: item.type === "link" ? item.url : undefined,
        iconColor,
        textColor,
      };

      const handler = resolveBentoHandler(item);
      const resolvedProps = handler ? await handler.execute(item, context) : null;

      return {
        key: getCardKey(item, index),
        props: { ...commonProps, ...resolvedProps },
      };
    }),
  );

  return (
    <BentoGrid className={className}>
      {cards.map(({ key, props }) => (
        <BentoCard key={key} {...props} />
      ))}
    </BentoGrid>
  );
};
