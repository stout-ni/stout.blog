export const LOCALES = ["en", "zh"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const hasLocale = (locale: string): locale is Locale => (LOCALES as readonly string[]).includes(locale);

export const localizeHref = (lang: string, href: string): string => {
  if (!href.startsWith("/") || href.startsWith("//")) {
    return href;
  }

  const resolvedLang = hasLocale(lang) ? lang : DEFAULT_LOCALE;
  if (href === `/${resolvedLang}` || href.startsWith(`/${resolvedLang}/`)) {
    return href;
  }

  return href === "/" ? `/${resolvedLang}` : `/${resolvedLang}${href}`;
};
