"use client";

import { ChevronDown, Radio } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamic import with SSR disabled for WebGL canvas
const HeroCanvas = dynamic(() => import("./hero-canvas").then((mod) => mod.HeroCanvas), {
  ssr: false,
  loading: () => (
    <div className="flex size-full items-center justify-center bg-[#0a0a0a] font-mono text-sm text-zinc-600">
      [INITIALIZING SYSTEM CORE...]
    </div>
  ),
});

export const HeroSection = () => {
  return (
    <section className="relative flex h-screen w-full flex-col justify-between overflow-hidden bg-[#0a0a0a] select-none">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 size-full">
        <HeroCanvas />
      </div>

      {/* Floating Minimalist Top Header */}
      <div className="pointer-events-none relative z-10 flex w-full items-center justify-between px-8 pt-24 md:px-16">
        <div className="flex items-center gap-3">
          <span className="flex size-2 animate-pulse rounded-full bg-amber-500" />
          <span className="font-mono text-xs tracking-widest text-zinc-400 uppercase">Core Engine // Active</span>
        </div>

        <div className="hidden items-center gap-2 font-mono text-xs text-zinc-500 sm:flex">
          <Radio className="size-3 text-amber-500" />
          <span>Interactive ASCII Dither Field</span>
        </div>
      </div>

      {/* Minimalist Center Title / Tagline */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-mono text-3xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
          STOUT<span className="text-amber-500">.</span>CORE
        </h1>
        <p className="mt-3 max-w-md font-mono text-xs tracking-wider text-zinc-400 sm:text-sm">
          A kinetic visual experiment combining glTF animation, Bayer matrix dithering, and dynamic phosphor ASCII
          shaders.
        </p>
      </div>

      {/* Floating Bottom Scroll Prompt */}
      <div className="pointer-events-none relative z-10 flex w-full flex-col items-center justify-center pb-8">
        <div className="flex flex-col items-center gap-1 font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
          <span>Scroll to Explore</span>
          <ChevronDown className="size-4 animate-bounce text-amber-500" />
        </div>
      </div>
    </section>
  );
};
