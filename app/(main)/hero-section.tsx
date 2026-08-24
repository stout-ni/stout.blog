"use client";

import React from "react";

import { motion, useScroll } from "motion/react";
import dynamic from "next/dynamic";

import { MorphingText } from "@/core/components/ui/morphing-text";

const WhaleScene = dynamic(() => import("@/core/features/whale").then((mod) => mod.WhaleScene), {
  ssr: false,
});

export const HeroSection = () => {
  const [isReady, setIsReady] = React.useState(false);

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"],
  });

  return (
    <section className="relative h-screen w-full select-none">
      <motion.div
        className="fixed inset-0 size-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: isReady ? 1 : 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      >
        <WhaleScene onReady={() => setIsReady(true)} scrollProgressMotion={scrollYProgress} />
      </motion.div>

      <motion.h1
        className="absolute inset-0 m-auto size-fit text-center text-2xl font-bold uppercase lg:text-3xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: isReady ? 1 : 0 }}
        viewport={{ once: false, margin: "-50% 0px 0px 0px" }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <span>The digital home of&nbsp;</span>
        <span className="text-[#30AFFF]">Stout's&nbsp;</span>
        <br />
        <MorphingText texts={["life", "journey"]} />
      </motion.h1>
    </section>
  );
};
