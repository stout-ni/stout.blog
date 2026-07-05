import { cn } from "@/lib/utils";

interface BentoGridProps extends React.ComponentPropsWithoutRef<"div"> {
  children: React.ReactNode;
  className?: string;
}

interface BentoCardProps extends React.ComponentPropsWithoutRef<"div"> {
  name?: string;
  className?: string;
  background?: React.ReactNode;
  Icon?: React.ElementType;
  description?: string;
  href?: string;
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => (
  <div className={cn("grid w-full auto-rows-48 grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4", className)} {...props}>
    {children}
  </div>
);

const BentoCard = ({ name, className, background, Icon, description, ...props }: BentoCardProps) => (
  <div
    key={name}
    className={cn(
      "group relative flex flex-col justify-between overflow-hidden rounded-xl",
      // light styles
      "bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
      // dark styles
      "transform-gpu dark:bg-background dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] dark:[border:1px_solid_rgba(255,255,255,.1)]",
      className,
    )}
    {...props}
  >
    <div className="absolute inset-0 z-0 size-full">{background}</div>
    <div className="pointer-events-none flex size-full flex-col justify-between p-6">
      <div className="flex items-center lg:gap-2">
        {Icon && <Icon className="size-6 rounded-sm text-neutral-700 shadow-sm" />}
        {name && <h3 className="text-lg font-semibold text-neutral-700 dark:text-neutral-300">{name}</h3>}
      </div>
      {description && <p className="text-xl font-semibold">{description}</p>}
    </div>

    <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-black/3 group-hover:dark:bg-neutral-800/10" />
  </div>
);

export { BentoCard, BentoGrid };
