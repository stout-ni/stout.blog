import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { NextResponse, type NextRequest, type ProxyConfig } from "next/server";

import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/i18n";

export const negotiateLocale = (acceptLanguageHeader: string | null): Locale => {
  if (!acceptLanguageHeader) return DEFAULT_LOCALE;

  try {
    const languages = new Negotiator({
      headers: { "accept-language": acceptLanguageHeader },
    })
      .languages()
      .filter((language) => language !== "*");

    if (languages.length === 0) return DEFAULT_LOCALE;

    return match(languages, LOCALES, DEFAULT_LOCALE) as Locale;
  } catch {
    return DEFAULT_LOCALE;
  }
};

export const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const pathnameHasLocale = LOCALES.some((locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`);

  if (pathnameHasLocale) return;

  const locale = negotiateLocale(request.headers.get("accept-language"));
  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;

  return NextResponse.redirect(redirectUrl);
};

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
} satisfies ProxyConfig;
