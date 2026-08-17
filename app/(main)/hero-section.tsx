"use client";

import React from "react";

import { useScroll } from "motion/react";
import dynamic from "next/dynamic";

const WhaleScene = dynamic(() => import("@/core/features/whale").then((mod) => mod.WhaleScene), {
  ssr: false,
});

export const HeroSection = () => {
  const containerRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={containerRef} className="relative h-[200vh] w-full select-none">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <WhaleScene scrollProgressMotion={scrollYProgress} />
      </div>
    </section>
  );
};
