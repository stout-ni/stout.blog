"use client";

import { ReactLenis } from "lenis/react";

import LogoIcon from "@/core/components/icons/logo.svg";
import { cn } from "@/lib/utils";

export const Footer = () => (
  <footer className={cn("sticky inset-be-0 -z-10 w-full pt-8")}>
    <ReactLenis />
    <div className="mt-8 grid grid-cols-[1fr_minmax(auto,768px)_1fr] px-8 py-2">
      <div className="col-start-2 flex h-16 items-center gap-4">
        <LogoIcon className="size-8" />
        <p className="text-sm leading-snug font-medium tracking-wide">
          <span>© 2026 Sitao Ni</span>
          <br />
          <span className="font-normal text-foreground/50">Design & Built in HZ</span>
        </p>
      </div>
    </div>
  </footer>
);
