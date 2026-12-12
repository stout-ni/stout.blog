"use client";

import React from "react";

import { motion, useScroll } from "motion/react";
import dynamic from "next/dynamic";

import { GlobalContext } from "@/core/components/providers/global-context.provider";
import { MorphingText } from "@/core/components/ui/morphing-text";

const WhaleScene = dynamic(() => import("./scene").then((mod) => mod.Scene), {
  ssr: false,
});

export const HeroSection = () => {
  const [isReady, setIsReady] = React.useState(false);

  const { locale } = React.useContext(GlobalContext);

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"],
  });

  const title = React.useMemo(() => {
    const replacements: Record<string, React.ReactElement> = { x: <span className="text-[#30AFFF]">Stout&nbsp;</span> };
    const keys = Object.keys(replacements);

    const escapedKeys = keys.map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const placeholderPattern = new RegExp(`(\\{(?:${escapedKeys.join("|")})\\})`, "g");

    return (
      <React.Fragment>
        {locale["hero-section-title"].split(placeholderPattern).map((segment, index) => {
          if (segment.startsWith("{") && segment.endsWith("}")) {
            const key = segment.slice(1, -1);
            if (Object.prototype.hasOwnProperty.call(replacements, key)) {
              const element = replacements[key];
              if (React.isValidElement(element) && element.key == null)
                return <React.Fragment key={index}>{element}</React.Fragment>;

              return element;
            }
          }

          return segment;
        })}
      </React.Fragment>
    );
  }, [locale]);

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
        {title}
        {/* <br /> */}
        <MorphingText texts={[locale["life"], locale["journey"]]} />
      </motion.h1>
    </section>
  );
};
