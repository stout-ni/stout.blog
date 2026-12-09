import { hasValidPrefix } from "@/lib/utils";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const letterboxdHandler: BentoHandler = defineHandler<"link">(
  (item): item is BentoTypeOf<"link"> => item.type === "link" && hasValidPrefix(item.url, ["letterboxd.com"]),
  async () => {
    return {
      name: "Letterboxd",
    };
  },
);
