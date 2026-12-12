"use client";

import React from "react";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import dynamic from "next/dynamic";

import { GlobalContext } from "@/core/components/providers/global-context.provider";
import { MorphingText } from "@/core/components/ui/morphing-text";
import { cn } from "@/lib/utils";

const WhaleScene = dynamic(() => import("./scene").then((mod) => mod.Scene), {
  ssr: false,
});

const HERO_SCROLL_SCREENS = 2;
const OFFSCREEN_DEACTIVATE_PROGRESS = 1.2;

const interpolateRichText = (template: string, replacements: Record<string, React.ReactNode>): React.ReactNode => {
  const keys = Object.keys(replacements);
  if (keys.length === 0) return template;

  const escapedKeys = keys.map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const placeholderPattern = new RegExp(`(\\{(?:${escapedKeys.join("|")})\\})`, "g");

  return template.split(placeholderPattern).map((segment, index) => {
    if (segment.startsWith("{") && segment.endsWith("}")) {
      const key = segment.slice(1, -1);
      if (Object.hasOwn(replacements, key)) {
        return <React.Fragment key={`${key}-${index}`}>{replacements[key]}</React.Fragment>;
      }
    }

    return segment;
  });
};

export const HeroSection = () => {
  const [isReady, setIsReady] = React.useState(false);
  const [isSceneActive, setIsSceneActive] = React.useState(true);
  const [isInteractive, setIsInteractive] = React.useState(true);
  const [viewportHeight, setViewportHeight] = React.useState(1000);

  const { locale } = React.useContext(GlobalContext);

  React.useEffect(() => {
    const updateHeight = () => {
      setViewportHeight(Math.max(window.innerHeight, 1));
    };

    updateHeight();
    window.addEventListener("resize", updateHeight, { passive: true });

    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const { scrollY } = useScroll();
  const heroScrollDistance = viewportHeight * HERO_SCROLL_SCREENS;

  const scrollProgressMotion = useTransform(scrollY, [0, heroScrollDistance], [0, 1]);

  useMotionValueEvent(scrollY, "change", (latestScrollY) => {
    const rawProgress = latestScrollY / heroScrollDistance;
    const nextActive = rawProgress < OFFSCREEN_DEACTIVATE_PROGRESS;
    const nextInteractive = rawProgress < 0.55;

    setIsSceneActive((prev) => (prev === nextActive ? prev : nextActive));
    setIsInteractive((prev) => (prev === nextInteractive ? prev : nextInteractive));
  });

  const handleReady = React.useCallback(() => {
    setIsReady(true);
  }, []);

  const title = React.useMemo(
    () =>
      interpolateRichText(locale["hero-section-title"] ?? "", {
        x: <span className="text-[#30AFFF]">Stout&nbsp;</span>,
      }),
    [locale],
  );

  const morphTexts = React.useMemo(() => [locale["life"] ?? "", locale["journey"] ?? ""], [locale]);

  return (
    <section className="relative h-screen w-full select-none">
      <motion.div
        className={cn(
          "fixed inset-0 z-0 size-full",
          !isInteractive && "pointer-events-none",
          !isSceneActive && "invisible",
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: isReady ? 1 : 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      >
        <WhaleScene active={isSceneActive} onReady={handleReady} scrollProgressMotion={scrollProgressMotion} />
      </motion.div>

      <motion.h1
        className="pointer-events-none absolute inset-0 z-10 m-auto size-fit text-center text-2xl font-bold uppercase lg:text-3xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: isReady ? 1 : 0 }}
        viewport={{ once: false, margin: "-50% 0px 0px 0px" }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        {title}
        <MorphingText texts={morphTexts} />
      </motion.h1>
    </section>
  );
};
