"use client";

import React from "react";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Link from "next/link";

import LogoIcon from "@/core/components/icons/logo.svg";

import type { BentoHandlerContext } from "@/lib/bento/types";

const BusinessCard = ({ locale }: BentoHandlerContext) => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 90%", "center 52%"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 130, damping: 22, mass: 0.35 });
  const rotateY = useTransform(smoothProgress, [0, 1], [0, 180]);

  return (
    <div ref={containerRef} className="size-full">
      <Link
        className="pointer-events-auto block size-full overflow-hidden perspective-distant"
        href="/resume.pdf"
        target="_blank"
      >
        <motion.div style={{ rotateY }} className="relative size-full will-change-transform transform-3d">
          <div className="absolute inset-0 size-full backface-hidden">
            <LogoIcon className="absolute inset-0 m-auto size-20" />
          </div>
          <div className="absolute inset-0 size-full rotate-y-180 backface-hidden">
            <div className="flex size-full flex-col items-center justify-center gap-0.5 p-6">
              <p className="text-2xl font-bold tracking-wider">{locale["resume-bento-title"]}</p>
              <p className="text-sm">{locale["resume-bento-description"]}</p>
            </div>
          </div>
        </motion.div>
      </Link>
    </div>
  );
};

export default BusinessCard;
