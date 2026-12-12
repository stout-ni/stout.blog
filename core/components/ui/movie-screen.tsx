import { cn } from "@/lib/utils";

export const MovieScreen = ({ className, children }: React.PropsWithChildren<{ className?: string }>) => (
  <div
    className={cn(
      "relative isolate size-full overflow-hidden shadow-[0_0_0_1px_#000,0_18px_40px_-12px_rgba(0,0,0,.55),0_0_60px_-10px_rgba(255,236,190,.18)]",
      className,
    )}
  >
    <div className="ambient-glow pointer-events-none absolute -inset-12 -z-10 rounded-[36px] opacity-0 blur-2xl" />
    <div className="relative size-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#0d0e12] shadow-[0_28px_70px_-12px_rgba(0,0,0,0.95),0_0_0_6px_#121318,0_0_0_7px_rgba(255,255,255,0.06)] transition-transform duration-700 ease-out select-none">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#262932_0%,#14161c_55%,#0a0b0e_100%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={cn(
            "absolute -inset-6 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,244,224,0.13)_0%,rgba(190,210,245,0.04)_42%,transparent_70%)]",
            "animate-[projector-flicker_4.3s_infinite,beam-drift_9.7s_ease-in-out_infinite]",
          )}
        />

        <div
          className={cn(
            "absolute -inset-4 bg-(image:--cinema-grain) opacity-45 mix-blend-soft-light",
            "animate-[grain-jitter_0.31s_steps(1)_infinite]",
          )}
        />

        <div
          className={cn(
            "absolute inset-y-0 inset-s-1/3 w-px bg-linear-to-b from-transparent via-amber-100/70 to-transparent",
            "animate-[film-scratch-a_6.7s_steps(1)_infinite]",
          )}
        />
        <div
          className={cn(
            "absolute inset-y-0 inset-s-2/3 w-px bg-linear-to-b from-transparent via-white/50 to-transparent",
            "animate-[film-scratch-b_11.3s_steps(1)_infinite]",
          )}
        />

        <div
          className={cn(
            "absolute inset-s-1/3 inset-bs-2/5 h-1 w-1 rounded-full bg-amber-100/80 blur-[0.5px]",
            "animate-[dust-speck-a_7.9s_ease-out_infinite]",
          )}
        />
        <div
          className={cn(
            "absolute inset-s-2/3 inset-bs-1/2 h-1.5 w-1.5 rounded-full bg-white/60 blur-[1px]",
            "animate-[dust-speck-b_13.1s_ease-out_infinite]",
          )}
        />
      </div>

      <div className="screen-perforation pointer-events-none absolute inset-0 z-10 opacity-70 mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-(image:--cinema-grain) opacity-35 mix-blend-soft-light" />

      <div className="pointer-events-none absolute inset-0 z-20 shadow-[inset_0_0_55px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.12)]" />

      <div className="absolute inset-0 z-30 flex items-center justify-center">
        <p className="text-2xl font-extrabold tracking-widest text-neutral-500">{children}</p>
      </div>
    </div>
  </div>
);
