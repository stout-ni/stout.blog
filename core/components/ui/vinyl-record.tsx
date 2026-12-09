import { cn } from "@/lib/utils";

const FALLBACK_COVER = "";

export const VinylRecord = ({ className, cover }: { className?: string; cover?: string }) => (
  <div className={cn("group relative aspect-square perspective-distant", className)}>
    <div
      className={cn(
        "absolute inset-0 size-full rounded-full shadow-2xl",
        "translate-x-2 transition-transform duration-1000 group-hover:translate-x-1/3",
      )}
    >
      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-zinc-700/50 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]",
          "bg-[repeating-radial-gradient(circle_at_50%_50%,#18181b_0px,#18181b_2px,#09090b_3px,#09090b_4px)] group-hover:animate-[spin_2s_linear_infinite]",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full mix-blend-screen",
            "bg-conic-[from_150deg_at_50%_50%,transparent_0deg,rgba(255,255,255,0.15)_30deg,transparent_60deg,transparent_180deg,rgba(255,255,255,0.15)_210deg,transparent_240deg]",
          )}
        />
        <div className="absolute h-1/2 w-1/2 rounded-full border border-zinc-800/80 bg-[#111]" />
        <div className="absolute flex h-1/3 w-1/3 items-center justify-center rounded-full bg-zinc-800 bg-size-[120%] bg-center shadow-inner">
          <div className="absolute inset-2 rounded-full border-[0.5px] border-dashed border-white/20 opacity-50" />
          <div className="z-10 h-2.5 w-2.5 rounded-full bg-zinc-200 shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] sm:h-3 sm:w-3" />
        </div>
      </div>
    </div>

    <div
      className={cn(
        "relative inset-0 z-10 size-full overflow-hidden rounded-xs border-t border-l border-white/10 bg-zinc-900 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] transition-shadow duration-500 group-hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)]",
        "transition-transform delay-200 duration-700 group-hover:-translate-x-1/6",
      )}
    >
      <div className="absolute inset-0 z-20 mix-blend-multiply shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]" />
      <div className="absolute inset-0 z-20 bg-linear-to-tr from-black/20 via-transparent to-white/5" />
      {/* oxlint-disable-next-line next/no-img-element */}
      <img src={cover || FALLBACK_COVER} alt="Album Cover" className="size-full object-cover" crossOrigin="anonymous" />
    </div>
  </div>
);
