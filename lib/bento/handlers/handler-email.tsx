import GmailIcon from "@/core/components/icons/gmail.svg";
import { brandColors } from "@/lib/colors";
import { getLocale } from "@/lib/locale";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const emailHandler: BentoHandler = defineHandler<"identity">(
  (item): item is BentoTypeOf<"identity"> => item.type === "identity" && item.platform === "email",
  async ({ identity }, { lang }) => {
    const locale = await getLocale(lang);

    return {
      name: locale["email-bento-title"],
      icon: GmailIcon,
      iconColor: brandColors.gmail,
      href: `mailto:${identity}`,
    };
  },
);
