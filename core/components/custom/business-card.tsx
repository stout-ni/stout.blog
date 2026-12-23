import Link from "next/link";

import LogoIcon from "@/core/components/icons/logo.svg";
import { cn } from "@/lib/utils";

import type { BentoHandlerContext } from "@/lib/bento/types";

const BusinessCard = ({ locale }: BentoHandlerContext) => (
  <Link
    className="group pointer-events-auto size-full overflow-hidden perspective-distant"
    href="/resume.pdf"
    target="_blank"
  >
    <div
      className={cn(
        "relative size-full",
        "transition-transform duration-700 ease-in-out transform-3d group-hover:rotate-y-180",
      )}
    >
      <div className="absolute inset-0 size-full backface-hidden">
        <LogoIcon className="absolute inset-0 m-auto size-20" />
      </div>
      <div className="absolute inset-0 size-full rotate-y-180 backface-hidden">
        <div className="flex size-full flex-col items-center justify-center gap-0.5 p-6">
          <p className="text-2xl font-bold tracking-wider">{locale["resume-bento-title"]}</p>
          <p className="text-sm">{locale["resume-bento-description"]}</p>
        </div>
      </div>
    </div>
  </Link>
);

export default BusinessCard;
