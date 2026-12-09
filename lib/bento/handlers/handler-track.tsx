import { VinylRecord } from "@/core/components/ui/vinyl-record";
import { brandColors } from "@/lib/colors";
import { hasValidPrefix } from "@/lib/utils";

import { defineHandler } from "../helpers/factory";
import { extractTrackId, fetchTrackInfo } from "../helpers/spotify";

import type { BentoHandler, BentoTypeOf } from "../types";

export const trackHandler: BentoHandler = defineHandler<"link">(
  (item): item is BentoTypeOf<"link"> => item.type === "link" && hasValidPrefix(item.url, ["open.spotify.com"]),
  async ({ url }) => {
    const { album } = (await fetchTrackInfo(extractTrackId(url))) || {};

    return {
      color: brandColors.spotify,
      background: <VinylRecord className="absolute inset-0 m-auto w-1/2" cover={album?.images[0].url} />,
    };
  },
);
