import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";

import type { Metadata } from "next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The digital home of Stout's life",
  description: "Code in the Day, Riffs at Night, Stories on the Road.",
};

export default ({ children }: Readonly<React.PropsWithChildren>) => (
  <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
    <body className="min-h-screen">
      {children}
      <Analytics />
      <SpeedInsights />
    </body>
  </html>
);
