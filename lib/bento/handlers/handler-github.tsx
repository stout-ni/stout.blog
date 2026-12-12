import GithubIcon from "@/core/components/icons/github.svg";
import { ContributionGraph } from "@/core/components/ui/contribution-graph";
import { brandColors } from "@/lib/colors";
import { getLocale } from "@/lib/locale";

import { defineHandler } from "../helpers/factory";
import { fetchContributionGraph } from "../helpers/github";

import type { BentoHandler, BentoTypeOf } from "../types";

export const githubHandler: BentoHandler = defineHandler<"identity">(
  (item): item is BentoTypeOf<"identity"> => item.type === "identity" && item.platform === "github",
  async ({ identity }, { lang }) => {
    const locale = await getLocale(lang);

    const data = await fetchContributionGraph(identity);

    return {
      name: identity,
      icon: GithubIcon,
      iconColor: brandColors.github,
      href: `https://github.com/${identity}`,
      background: (
        <div className="size-full p-6">
          <div className="flex h-full flex-col gap-2 pt-10">
            <ContributionGraph className="flex-1" data={data} />
            <div className="flex items-center justify-end">
              <p className="space-x-1 align-baseline">
                <span className="font-mono text-sm font-semibold">{data?.totalContributions}</span>
                <span className="text-xs text-foreground/60">{locale["contributions"]}</span>
              </p>
            </div>
          </div>
        </div>
      ),
    };
  },
);
