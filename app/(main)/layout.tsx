import { ReactLenis } from "lenis/react";
import { ThemeProvider } from "next-themes";

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/core/components/ui/navigation-menu";

const NAVIGATION_ITEMS = [
  { label: "The Parlor", href: "/" },
  { label: "Grab a Pint", href: "/#contact" },
  { label: "Field Notes", href: "/blog" },
];

export default ({ children }: Readonly<React.PropsWithChildren>) => (
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <main>
      <header className="fixed inset-x-0 inset-bs-6 z-50 w-full">
        <div className="flex flex-col items-center">
          <NavigationMenu className="isolate bg-background/30 backdrop-blur-md backdrop-saturate-120">
            <NavigationMenuList>
              {NAVIGATION_ITEMS.map(({ label, href }) => (
                <NavigationMenuItem key={label}>
                  <NavigationMenuLink href={href}>{label}</NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </header>
      <div className="w-full">{children}</div>
      <footer>
        <ReactLenis />
      </footer>
    </main>
  </ThemeProvider>
);
