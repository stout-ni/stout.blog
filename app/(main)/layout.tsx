import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ReactLenis } from "lenis/react";

import { Navigation } from "@/components/layouts/navigation";

export default ({ children }: Readonly<React.PropsWithChildren>) => (
  <div className="flex flex-1 gap-4 p-8">
    <Navigation
      className="sticky top-8 h-[calc(100vh-64px)] basis-36"
      items={[
        { label: "About", href: "/" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ]}
    />
    <ReactLenis />
    <main className="flex flex-1 flex-col">{children}</main>
    <Analytics />
    <SpeedInsights />
  </div>
);
