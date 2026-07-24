import { ReactLenis } from "lenis/react";

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";

export default ({ children }: Readonly<React.PropsWithChildren>) => (
  <main>
    <header className="fixed inset-x-0 inset-bs-6 z-50 w-full">
      <div className="flex flex-col items-center">
        <NavigationMenu className="isolate bg-background/30 backdrop-blur-md backdrop-saturate-120" value="about">
          <NavigationMenuList>
            <NavigationMenuItem value="about">
              <NavigationMenuLink href="/">The Parlor</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem value="blog">
              <NavigationMenuLink href="/blog">Field Notes</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem value="contact">
              <NavigationMenuLink href="/contact">Grab a Pint</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
    <div className="grid grid-cols-[1fr_minmax(auto,1080px)_1fr]">
      <div className="col-start-2">{children}</div>
    </div>
    <footer>
      <ReactLenis />
    </footer>
  </main>
);
