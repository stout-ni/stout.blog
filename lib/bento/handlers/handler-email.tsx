import GmailIcon from "@/core/components/icons/gmail.svg";
import { brandColors } from "@/lib/colors";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const emailHandler: BentoHandler = defineHandler<"identity">(
  (item): item is BentoTypeOf<"identity"> => item.type === "identity" && item.platform === "email",
  async ({ identity }, { locale }) => ({
    name: locale["email-bento-title"],
    icon: GmailIcon,
    iconColor: brandColors.gmail,
    href: `mailto:${identity}`,
  }),
);
