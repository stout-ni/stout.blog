import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { NextResponse, type NextRequest, type ProxyConfig } from "next/server";

const LOCALES = ["en", "zh"] as const;
const DEFAULT_LOCALE = "en";

const getLocale = (request: NextRequest) => {
  const languages = new Negotiator({
    headers: { "accept-language": Object.assign(request.headers) },
  }).languages();
  return match(languages, LOCALES, DEFAULT_LOCALE);
};

export const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const pathnameHasLocale = LOCALES.some((locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`);

  if (pathnameHasLocale) return;

  // Redirect if there is no locale
  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  // e.g. incoming request is /products
  // The new URL is now /en-US/products
  return NextResponse.redirect(request.nextUrl);
};

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    "/((?!api|_next|.*\\..*).*)",
    // Optional: only run on root (/) URL
    // '/'
  ],
} satisfies ProxyConfig;
