"use client";

import React from "react";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";

import PaperPlane from "@/core/components/icons/paper-plane.svg";
import Targeting from "@/core/components/icons/targeting.svg";
import { Iphone } from "@/core/components/ui/iphone";

import type { BentoHandlerContext } from "@/lib/bento/types";

const InstantPage = ({ locale }: BentoHandlerContext) => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 90%", "center 48%"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 });

  const phoneRotate = useTransform(smoothProgress, [0, 1], [0, 12]);
  const paperPlaneX = useTransform(smoothProgress, [0.2, 1], ["0%", "-75%"]);
  const paperPlaneY = useTransform(smoothProgress, [0.2, 1], ["0%", "-25%"]);
  const targetingOffset = useTransform(smoothProgress, [0, 0.85], ["-200%", "-32px"]);
  const instantPageY = useTransform(smoothProgress, [0.15, 0.95], ["100%", "0%"]);

  return (
    <div ref={containerRef} className="relative size-full">
      <div className="absolute inset-s-4 inset-be-4 z-10 w-1/2 pe-8">
        <p className="text-lg font-semibold lg:text-xl">{locale["instant-page-bento-description"]}</p>
      </div>

      <motion.div
        style={{ rotate: phoneRotate }}
        className="absolute inset-e-4 -inset-be-1/12 max-h-full w-1/2 will-change-transform"
      >
        <motion.div
          style={{ x: paperPlaneX, y: paperPlaneY }}
          className="absolute inset-y-0 inset-s-0 my-auto h-fit w-full will-change-transform"
        >
          <PaperPlane className="w-full" />
        </motion.div>

        <motion.div
          style={{ x: targetingOffset, y: targetingOffset }}
          className="absolute inset-s-0 inset-bs-0 z-10 w-1/2 will-change-transform"
        >
          <Targeting className="w-full" />
        </motion.div>

        <Iphone className="overflow-hidden">
          <Image
            className="size-full object-cover object-top"
            width="246"
            height="532"
            src="/images/tiktok-video.png"
            alt="TikTok video screenshot"
          />
          <motion.div style={{ y: instantPageY }} className="absolute inset-0 size-full will-change-transform">
            <Image
              className="size-full object-cover object-top"
              width="375"
              height="812"
              src="/images/tiktok-instant-page.png"
              alt="TikTok Instant Page screenshot"
            />
          </motion.div>
        </Iphone>
      </motion.div>
    </div>
  );
};

export default InstantPage;
