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
      <motion.div ref={ref} className="col-start-2 text-xl *:mt-8 lg:text-2xl" style={{ filter, transform }}>
        {children}
      </motion.div>
    </section>
  );
};
