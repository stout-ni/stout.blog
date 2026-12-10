import GithubIcon from "@/core/components/icons/github.svg";
import { ContributionGraph } from "@/core/components/ui/contribution-graph";
import { brandColors } from "@/lib/colors";

import { defineHandler } from "../helpers/factory";
import { fetchContributionGraph } from "../helpers/github";

import type { BentoHandler, BentoTypeOf } from "../types";

export const githubHandler: BentoHandler = defineHandler<"identity">(
  (item): item is BentoTypeOf<"identity"> => item.type === "identity" && item.platform === "github",
  async ({ identity }) => ({
    name: "Github",
    icon: GithubIcon,
    iconColor: brandColors.github,
    background: (
      <ContributionGraph
        className="absolute inset-y-6 inset-e-6 m-auto"
        data={await fetchContributionGraph(identity)}
      />
    ),
  }),
);
