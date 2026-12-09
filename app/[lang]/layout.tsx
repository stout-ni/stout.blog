import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";
import { Geist, Geist_Mono } from "next/font/google";

import { GlobalContextProvider } from "@/core/components/providers/global-context.provider";
import { getLocale } from "@/lib/locale";

import { Footer } from "./footer";
import { Header } from "./header";
import "./globals.css";

import type { Metadata } from "next";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const generateStaticParams = async () => {
  return [{ lang: "en" }, { lang: "zh" }];
};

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
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen">
        <GlobalContextProvider lang={lang} locale={locale}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <main>
              <Header />
              <div className="w-full bg-background">{children}</div>
              <Footer />
            </main>
          </ThemeProvider>
          <Analytics />
          <SpeedInsights />
        </GlobalContextProvider>
      </body>
    </html>
  );
};
