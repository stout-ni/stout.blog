import XIcon from "@/core/components/icons/x.svg";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const twitterHandler: BentoHandler = defineHandler<"identity">(
  (item): item is BentoTypeOf<"identity"> => item.type === "identity" && item.platform === "twitter",
  async ({ identity }) => {
    return {
      name: identity,
      icon: XIcon,
      href: `https://x.com/${identity}`,
    };
  },
);
