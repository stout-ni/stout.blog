import { cn } from "@/lib/utils";

import { BentoCard } from "../ui/bento-grid";

export interface NavigationProps {
  className?: string;
  items: { label: string; href: string }[];
}

export const Navigation = ({ className, items }: NavigationProps) => (
  <header className={cn("flex flex-col gap-2", className)}>
    <ul className="flex flex-1 flex-col gap-2">
      {items.map(({ label, href }) => (
        <li key={href} className="flex-1">
          <BentoCard className="h-full" href={href} name={label} />
        </li>
      ))}
    </ul>
  </header>
);
