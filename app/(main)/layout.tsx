import { ReactLenis } from "lenis/react";
import { ThemeProvider } from "next-themes";

import { Header } from "./header";

export default ({ children }: Readonly<React.PropsWithChildren>) => (
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <main>
      <Header />
      <div className="w-full">{children}</div>
      <footer>
        <ReactLenis />
      </footer>
    </main>
  </ThemeProvider>
);
