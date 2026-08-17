import { ContributionGraph } from "@/core/components/custom/contribution-graph";
import Github from "@/core/components/icons/github.svg";
import { brandColors } from "@/lib/colors";

import { defineHandler } from "../helpers/factory";
import { fetchContributionGraph } from "../helpers/github";

import type { BentoHandler, BentoTypeOf } from "../types";

export const githubHandler: BentoHandler = defineHandler<"identity">(
  (item): item is BentoTypeOf<"identity"> => item.type === "identity" && item.platform === "github",
  async ({ identity }) => ({
    name: "Github",
    icon: Github,
    color: brandColors.github,
    background: (
      <ContributionGraph
        className="absolute inset-y-6 inset-e-6 m-auto"
        data={await fetchContributionGraph(identity)}
      />
    ),
  }),
);
