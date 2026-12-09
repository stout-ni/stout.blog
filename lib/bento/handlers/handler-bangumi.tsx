import { hasValidPrefix } from "@/lib/utils";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const bangumiHandler: BentoHandler = defineHandler<"link">(
  (item): item is BentoTypeOf<"link"> => item.type === "link" && hasValidPrefix(item.url, ["bangumi.tv"]),
  async () => {
    return {
      name: "Bangumi",
    };
  },
);
