"use client";

import React from "react";

import { Check, ChevronDown, Edit, User2, X } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

import DesignAwardIcon from "@/core/components/icons/design-award.svg";
import IfAwardIcon from "@/core/components/icons/if-award.svg";
import SuggestionIcon from "@/core/components/icons/keystone-suggestion.svg";

const Keystone = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 90%", "center 48%"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 });

  const topCircleScale = useTransform(smoothProgress, [0, 1], [1, 1.1]);
  const bottomCircleScale = useTransform(smoothProgress, [0, 1], [1, 0.75]);
  const circleRotate = useTransform(smoothProgress, [0, 1], [0, -12]);

  const showcaseScale = useTransform(smoothProgress, [0, 1], [1, 1.1]);

  const pillBorderColor = useTransform(smoothProgress, [0.15, 0.85], ["#D3D4D5", "#009995"]);
  const pillBgColor = useTransform(smoothProgress, [0.15, 0.85], ["#FFFFFF", "#E8FBF9"]);
  const pillTextColor = useTransform(smoothProgress, [0.15, 0.85], ["#6D6E70", "#017976"]);

  const controlBorderColor = useTransform(smoothProgress, [0.2, 0.8], ["#D3D4D5", "#009995"]);
  const controlBgColor = useTransform(smoothProgress, [0.2, 0.8], ["#FFFFFF", "#009995"]);
  const checkScale = useTransform(smoothProgress, [0.3, 0.85], [0, 1]);
  const radioDotScale = useTransform(smoothProgress, [0.2, 0.85], [2, 1]);

  const switchTrackBg = useTransform(smoothProgress, [0.25, 0.85], ["#D3D4D5", "#009995"]);
  const switchKnobX = useTransform(smoothProgress, [0.25, 0.9], ["0%", "100%"]);

  const progressBarX = useTransform(smoothProgress, [0.1, 0.95], ["-91.667%", "-8.333%"]);
  const awardOverlayY = useTransform(smoothProgress, [0.2, 0.9], ["100%", "0%"]);

  return (
    <div ref={containerRef} className="relative size-full bg-[#d7f2f0] text-[#121415]">
      <div aria-hidden="true" className="relative z-0 size-full">
        <motion.div
          style={{ x: "-25%", y: "-50%", scale: topCircleScale, rotate: circleRotate }}
          className="absolute inset-s-0 inset-bs-0 aspect-square w-full origin-top-right rounded-full bg-[#e8fbf9] will-change-transform"
        />
        <motion.div
          style={{ x: "25%", y: "25%", scale: bottomCircleScale, rotate: circleRotate }}
          className="absolute inset-e-0 inset-be-0 aspect-square w-5/6 origin-bottom-left rounded-full bg-[#e8fbf9] will-change-transform"
        />
      </div>

      <motion.div
        aria-hidden="true"
        style={{ scale: showcaseScale }}
        className="absolute inset-0 m-auto flex h-fit w-5/6 flex-col gap-y-2 pbe-8 will-change-transform"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#E9EBFF] text-[#8078F6]">
            <User2 className="size-3" />
          </span>
          <motion.span
            style={{ borderColor: pillBorderColor, backgroundColor: pillBgColor, color: pillTextColor }}
            className="rounded-full border px-3 py-0.5 text-xs font-medium"
          >
            Recommended
          </motion.span>
          <div className="inline-flex items-center gap-x-2">
            <motion.span
              style={{ borderColor: controlBorderColor, backgroundColor: controlBgColor }}
              className="relative size-5 rounded-sm border-2 text-white"
            >
              <motion.span
                style={{ scale: checkScale }}
                className="absolute inset-0 m-auto flex size-4 origin-bottom-left items-center justify-center"
              >
                <Check className="size-4" />
              </motion.span>
            </motion.span>
            <span className="text-sm">TikTok</span>
          </div>
          <span className="rounded-sm bg-[#E9EBFF] px-1.5 py-0.5 text-xs font-medium text-[#665CD6]">New</span>
          <div className="flex items-center gap-x-2">
            <motion.div
              style={{ borderColor: controlBorderColor, backgroundColor: controlBgColor }}
              className="relative size-5 rounded-full border-2"
            >
              <motion.div
                style={{ scale: radioDotScale }}
                className="absolute inset-0 m-auto size-2 rounded-full bg-white"
              />
            </motion.div>
            <span className="text-sm">TikTok</span>
          </div>
          <motion.div style={{ backgroundColor: switchTrackBg }} className="relative h-5 w-9 rounded-full">
            <motion.div
              style={{ x: switchKnobX }}
              className="absolute inset-y-0 inset-s-0.5 my-auto size-4 rounded-full bg-white"
            />
          </motion.div>
        </div>

        <div className="flex items-center gap-x-2 rounded-sm bg-white p-1 ring ring-[#D3D4D5]">
          <div className="flex flex-1 items-center gap-x-1">
            <div className="flex items-center gap-x-1 rounded-xs bg-[#ECECED] px-2 py-1 text-[#6D6E70]">
              <span className="text-sm font-medium">United States</span>
              <X className="size-3" />
            </div>
            <div className="flex items-center gap-x-1 rounded-xs bg-[#ECECED] px-2 py-1 text-[#6D6E70]">
              <span className="text-sm font-medium">Canada</span>
              <X className="size-3" />
            </div>
          </div>
          <ChevronDown className="size-4" />
        </div>

        <div className="flex gap-x-4 rounded-sm border-s-2 border-[#8078F6] bg-[#F8F8F9] p-4">
          <SuggestionIcon className="size-4 shrink-0" />
          <div className="flex flex-col gap-y-2">
            <span className="text-sm font-medium">Suggestion</span>
            <span className="text-xs">To get sufficient delivery, we suggest a minimal bid setting above 20.</span>
            <span className="text-xs text-[#017976]">See details</span>
          </div>
          <X className="size-4 shrink-0" />
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-[#ECECED]">
          <motion.div
            style={{ x: progressBarX }}
            className="h-full w-full rounded-full bg-[#009995] will-change-transform"
          />
        </div>

        <div className="flex items-center gap-x-2">
          <button type="button" tabIndex={-1} className="rounded-sm bg-[#009995] px-4 py-2 text-sm text-white">
            Create ad
          </button>
          <button type="button" tabIndex={-1} className="rounded-sm bg-[#F8F8F9] px-4 py-2 text-sm ring ring-[#87898B]">
            Logs
          </button>
          <button type="button" tabIndex={-1} className="rounded-sm bg-[#404142] p-2 text-white">
            <Edit className="size-5 p-0.5" />
          </button>
        </div>
      </motion.div>

      <a
        aria-label="iF Design Award — Keystone Design System"
        className="pointer-events-auto absolute inset-e-8 inset-bs-8 size-12 overflow-hidden"
        href="https://ifdesign.com/en/winner-ranking/project/keystone-design-system/702971"
        target="_blank"
        rel="noopener noreferrer"
      >
        <IfAwardIcon className="size-full" />
        <motion.div style={{ y: awardOverlayY }} className="absolute inset-0 size-full will-change-transform">
          <DesignAwardIcon className="size-full" />
        </motion.div>
      </a>
    </div>
  );
};

export default Keystone;
