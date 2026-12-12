"use client";

import React from "react";

import Image from "next/image";

import PaperPlane from "@/core/components/icons/paper-plane.svg";
import Targeting from "@/core/components/icons/targeting.svg";
import { GlobalContext } from "@/core/components/providers/global-context.provider";
import { Iphone } from "@/core/components/ui/iphone";
import { cn } from "@/lib/utils";

const InstantPage = () => {
  const { locale } = React.useContext(GlobalContext);

  return (
    <div className="group relative size-full">
      <div className="absolute inset-s-4 inset-be-4 z-10 w-1/2 pe-8">
        <p className="text-lg font-semibold lg:text-xl">{locale["instant-page-bento-description"]}</p>
      </div>

      <div className="absolute inset-e-4 -inset-be-1/12 max-h-full w-1/2 transition-transform group-hover:rotate-12">
        <PaperPlane
          className={cn(
            "absolute inset-y-0 inset-s-0 my-auto w-full",
            "transition-transform delay-150 duration-500 group-hover:-translate-x-3/4 group-hover:-translate-y-1/4",
          )}
        />
        <Targeting
          className={cn(
            "absolute inset-s-0 inset-bs-0 z-10 w-1/2 translate-[-200%]",
            "transition-transform duration-500 group-hover:-translate-8",
          )}
        />
        <Iphone className="overflow-hidden">
          <Image
            className="size-full object-cover object-top"
            width="246"
            height="532"
            src="/images/tiktok-video.png"
            alt="TikTok video screenshot"
          />
          <Image
            className={cn(
              "absolute inset-0 size-full translate-y-full object-cover object-top",
              "transition-transform delay-100 duration-500 group-hover:translate-y-0",
            )}
            width="375"
            height="812"
            src="/images/tiktok-instant-page.png"
            alt="TikTok Instant Page screenshot"
          />
        </Iphone>
      </div>
    </div>
  );
};

export default InstantPage;
