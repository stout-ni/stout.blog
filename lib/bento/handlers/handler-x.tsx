import { TweetCard } from "@/core/components/ui/tweet-card";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const xHandler: BentoHandler = defineHandler<"identity">(
  (item): item is BentoTypeOf<"identity"> => item.type === "identity" && item.platform === "x",
  async ({ identity, tweetId }) => {
    return {
      href: `https://x.com/${identity}`,
      background: tweetId && <TweetCard className="size-full max-w-full border-0" id={tweetId} />,
    };
  },
);
