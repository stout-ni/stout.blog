"use client";

import React from "react";

import { motion } from "motion/react";
import Link from "next/link";

import LogoIcon from "@/core/components/icons/logo.svg";
import { GlobalContext } from "@/core/components/providers/global-context.provider";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/core/components/ui/navigation-menu";
import { localizeHref } from "@/lib/i18n";

import type { LocaleKey } from "@/lib/locale";

const NAVIGATION_ITEMS: readonly { labelKey: LocaleKey; href: string }[] = [
  { labelKey: "navigation-introduction", href: "/#intro" },
  { labelKey: "navigation-contact", href: "/#contact" },
  { labelKey: "navigation-blog", href: "/blog" },
];

export const Header = () => {
  const { lang, locale } = React.useContext(GlobalContext);

  return (
    <motion.header
      className="fixed inset-x-0 inset-bs-6 z-50 w-full"
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "backInOut", delay: 1.5 }}
    >
      <div className="flex flex-col items-center">
        <NavigationMenu viewport={false} className="isolate bg-background/30 backdrop-blur-md backdrop-saturate-120">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href={localizeHref(lang, "/")} aria-label="Home">
                  <LogoIcon className="size-4" />
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            {NAVIGATION_ITEMS.map(({ labelKey, href }) => (
              <NavigationMenuItem key={labelKey}>
                <NavigationMenuLink asChild>
                  <Link href={localizeHref(lang, href)}>{locale[labelKey]}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </motion.header>
  );
};
