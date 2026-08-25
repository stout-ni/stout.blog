"use client";

import { motion } from "motion/react";

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/core/components/ui/navigation-menu";

const NAVIGATION_ITEMS = [
  { label: "Introduction", href: "/#intro" },
  { label: "Grab a Pint", href: "/#contact" },
  { label: "Field Notes", href: "/blog" },
];

export const Header = () => (
  <motion.header
    className="fixed inset-x-0 inset-bs-6 z-50 w-full"
    initial={{ opacity: 0, y: -100 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease: "backInOut", delay: 1.5 }}
  >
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
  </motion.header>
);
