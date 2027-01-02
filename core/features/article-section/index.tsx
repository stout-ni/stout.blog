"use client";

import React from "react";

import { motion, useScroll, useTransform } from "motion/react";

export const ArticleSection = ({ children }: React.PropsWithChildren) => {
  const ref = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const filter = useTransform(scrollYProgress, [0.5, 1], ["blur(0px)", "blur(10px)"]);
  const transform = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["translateZ(1px)", "translateZ(-10px)", "translateZ(-20px)"],
  );

  return (
    <section
      id="intro"
      className="relative z-10 mt-[100vh] grid min-h-screen grid-cols-[1fr_minmax(auto,768px)_1fr] px-6 perspective-dramatic sm:px-16"
    >
      <motion.div
        ref={ref}
        className="col-start-2 space-y-8! leading-relaxed sm:space-y-6! sm:text-lg"
        style={{ filter, transform }}
      >
        <div className="text-tide mb-4 flex items-center gap-3 font-mono text-sm font-medium tracking-widest uppercase sm:mb-6">
          <span
            className="h-4 w-10 shrink-0 bg-[radial-gradient(circle,currentColor_0.8px,transparent_1px)] mask-[linear-gradient(to_right,#000,transparent)] bg-size-[4px_4px]"
            aria-hidden="true"
          />
        </div>
        {children}
      </motion.div>
    </section>
  );
};
