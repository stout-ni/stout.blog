import { InstagramFeed } from "@/core/components/custom/instagram-feed";
import InstagramIcon from "@/core/components/icons/instagram.svg";
import { brandColors } from "@/lib/colors";

import { defineHandler } from "../helpers/factory";
import { fetchInstagramProfile } from "../helpers/instagram";

import type { BentoHandler, BentoTypeOf } from "../types";

export const instagramHandler: BentoHandler = defineHandler<"identity">(
  (item): item is BentoTypeOf<"identity"> => item.type === "identity" && item.platform === "instagram",
  async ({ identity }) => {
    const profile = await fetchInstagramProfile();

    return {
      name: identity,
      icon: InstagramIcon,
      iconColor: brandColors.instagram,
      href: `https://www.instagram.com/${identity}`,
      background: <InstagramFeed identity={identity} data={profile} />,
    };
  },
);
