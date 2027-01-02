import { cn } from "@/lib/utils";

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  description?: string;
}

export const SectionHeader = ({ className, title, subtitle, description, ...props }: SectionHeaderProps) => (
  <div
    className={cn(
      "border-rule flex flex-col gap-4 border-t py-6 md:flex-row md:items-end md:justify-between md:gap-6 lg:py-8",
      className,
    )}
    {...props}
  >
    <div>
      <p className="text-tide mb-2 flex items-center gap-2.5 font-mono text-sm font-medium tracking-[.09em] uppercase">
        <span className="size-2 bg-[#408d95]" aria-hidden="true"></span> {subtitle}
      </p>
      <h2 id="interests-title" className="text-[clamp(3.1rem,7.2vw,7.6rem)] leading-[.93] font-bold tracking-[-.085em]">
        {title}
        <span className="text-[#2a7780]">.</span>
      </h2>
    </div>
    <p className="text-tide max-w-[34ch] text-base leading-snug md:mb-1 lg:text-lg">{description}</p>
  </div>
);
