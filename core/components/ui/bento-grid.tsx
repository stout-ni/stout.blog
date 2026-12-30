import Link from "next/link";

import { cn, isExternalHref } from "@/lib/utils";

interface BentoGridProps extends React.ComponentPropsWithoutRef<"div"> {
  children: React.ReactNode;
  className?: string;
}

interface BentoCardProps extends React.ComponentPropsWithoutRef<"div"> {
  name?: string;
  className?: string;
  background?: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
  href?: string;
  iconColor?: string;
  textColor?: string;
}

function BentoGrid({ children, className, ...props }: BentoGridProps) {
  return (
    <div
      className={cn("grid w-full auto-rows-42 grid-cols-1 gap-4 lg:auto-rows-64 lg:grid-cols-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}

function BentoCard({
  name,
  className,
  background,
  icon: Icon,
  description,
  href,
  iconColor,
  textColor,
  ...props
}: BentoCardProps) {
  const variables = { "--text": textColor, "--icon": iconColor } as React.CSSProperties;
  const isExternal = href ? isExternalHref(href) : false;

  return (
    <div
      className={cn(
        "group relative isolate flex flex-col justify-between overflow-hidden rounded-2xl transition-colors duration-300",
        // light styles
        "bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        // dark styles
        "transform-gpu dark:bg-background dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] dark:[border:1px_solid_rgba(255,255,255,.1)]",
        className,
      )}
      style={variables}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 z-0 size-full">{background}</div>
      <div className="pointer-events-none relative z-10 flex size-full flex-col justify-between p-6">
        <div className="flex items-center gap-2">
          {Icon && (
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-(--icon) shadow-sm",
                iconColor ? "text-white" : "text-foreground",
              )}
            >
              <Icon className="size-5 fill-current" />
            </span>
          )}
          {name && <h3 className="text-lg font-semibold text-(--text)">{name}</h3>}
        </div>
        {description && <p className="text-lg font-semibold text-(--text) lg:text-xl">{description}</p>}
      </div>

      {href && (
        <Link
          aria-label={name ?? description ?? href}
          className="absolute inset-0 z-20 transform-gpu transition-colors duration-300 group-hover:bg-black/3 group-hover:dark:bg-neutral-800/10"
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          href={href}
        />
      )}
    </div>
  );
}

export { BentoCard, BentoGrid };

export type { BentoCardProps, BentoGridProps };
