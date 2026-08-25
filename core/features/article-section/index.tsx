"use client";

import React from "react";

import { motion, useScroll, useTransform } from "motion/react";

import Article from "@/content/0-introduction.md";

export const ArticleSection = () => {
  const ref = React.useRef(null);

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
      className="mt-[100vh] grid h-screen grid-cols-[1fr_minmax(auto,1080px)_1fr] px-16 perspective-dramatic"
    >
      <motion.div ref={ref} className="col-start-2 text-xl *:mt-8 lg:text-2xl" style={{ filter, transform }}>
        <Article />
      </motion.div>
    </section>
  );
};
