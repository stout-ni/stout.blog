import LetterboxdIcon from "@/core/components/icons/letterboxd.svg";
import { MovieScreen } from "@/core/components/ui/movie-screen";
import { hasValidPrefix } from "@/lib/utils";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const letterboxdHandler: BentoHandler = defineHandler<"link">(
  (item): item is BentoTypeOf<"link"> => item.type === "link" && hasValidPrefix(item.url, ["letterboxd.com"]),
  async () => {
    return {
      icon: LetterboxdIcon,
      background: <MovieScreen>LETTERBOXD</MovieScreen>,
    };
  },
);
