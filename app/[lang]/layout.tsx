import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";

import { GlobalContextProvider } from "@/core/components/providers/global-context.provider";
import { SmoothScrollProvider } from "@/core/components/providers/smooth-scroll.provider";
import { LOCALES } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

import { Footer } from "./footer";
import { Header } from "./header";
import "./globals.css";

import type { Metadata } from "next";

const fontSans = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fontMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const generateStaticParams = async () => LOCALES.map((lang) => ({ lang }));

export const generateMetadata = async ({ params }: LayoutProps<"/[lang]">): Promise<Metadata> => {
  const { lang } = await params;
  const locale = await getLocale(lang);

  return {
    title: locale["metadata-title"],
    description: locale["metadata-description"],
  };
};

export default async ({ children, params }: Readonly<LayoutProps<"/[lang]">>) => {
  const { lang } = await params;
  const locale = await getLocale(lang);

  return (
    <html lang={lang} className={`${fontSans.variable} ${fontMono.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen">
        <GlobalContextProvider lang={lang} locale={locale}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <SmoothScrollProvider>
              <main>
                <Header />
                <div className="w-full bg-background">{children}</div>
                <Footer />
              </main>
            </SmoothScrollProvider>
          </ThemeProvider>
          <Analytics />
          <SpeedInsights />
        </GlobalContextProvider>
      </body>
    </html>
  );
};
