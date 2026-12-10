import { hasValidPrefix } from "@/lib/utils";
import { cn } from "@/lib/utils";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const bangumiHandler: BentoHandler = defineHandler<"link">(
  (item): item is BentoTypeOf<"link"> => item.type === "link" && hasValidPrefix(item.url, ["bangumi.tv"]),
  async () => {
    return {
      background: (
        <div className="group relative flex size-full flex-col gap-2 px-4 py-8">
          <svg className="fill-primary" viewBox="0 20 400 60" width="100%" height="64" preserveAspectRatio="none">
            <text x="0" y="80" fontSize="80" fontWeight="800" textLength="400" lengthAdjust="spacingAndGlyphs">
              BANGUMI
            </text>
          </svg>
          <div className="flex-1 overflow-hidden border-2 border-primary bg-background">
            <div
              className={cn(
                "size-full bg-primary mask-[url(/images/vagabond.png)] mask-cover mask-center mask-no-repeat",
                "transition-transform duration-500 group-hover:scale-110",
              )}
            />
          </div>
        </div>
      ),
    };
  },
);
