"use client";

import React from "react";

import { cn } from "@/lib/utils";

const CollapsibleContext = React.createContext({ isOpen: false, toggle: () => {} });

function Collapsible({
  children,
  defaultOpen = false,
  className = "",
  ...props
}: React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement> & { defaultOpen?: boolean }>) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  const toggle = () => setIsOpen((prev) => !prev);

  return (
    <CollapsibleContext.Provider value={{ isOpen, toggle }}>
      <div className={className} {...props}>
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
}

function CollapsibleTrigger({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { isOpen, toggle } = React.useContext(CollapsibleContext);

  return (
    <button type="button" onClick={toggle} aria-expanded={isOpen} className={className} {...props}>
      {children}
    </button>
  );
}

function CollapsibleContent({ children, className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { isOpen } = React.useContext(CollapsibleContext);

  return (
    <div
      className={cn("grid transition-all", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]", className)}
      aria-hidden={!isOpen}
      {...props}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
