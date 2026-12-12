import SteamIcon from "@/core/components/icons/steam.svg";
import { GameGallery } from "@/core/components/ui/game-gallery";
import { getLocale } from "@/lib/locale";

import { defineHandler } from "../helpers/factory";
import { fetchSteamProfile, getSteamProfileUrl } from "../helpers/steam";

import type { BentoHandler, BentoTypeOf } from "../types";

export const steamHandler: BentoHandler = defineHandler<"identity">(
  (item): item is BentoTypeOf<"identity"> => item.type === "identity" && item.platform === "steam",
  async ({ identity }, { lang }) => {
    const locale = await getLocale(lang);

    const profile = await fetchSteamProfile(identity);

    return {
      name: "Steam",
      icon: SteamIcon,
      href: profile?.profileUrl ?? getSteamProfileUrl(identity),
      background: (
        <div className={"flex size-full flex-col p-6"}>
          <div className="flex min-h-0 flex-1 flex-col gap-3 pt-12">
            <GameGallery games={profile?.games} />

            <div className="flex items-center justify-between gap-2">
              {profile?.currentGame ? (
                <p className="flex min-w-0 items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                  <span className="size-1.5 shrink-0 rounded-full bg-current" />
                  <span className="truncate">{profile.currentGame.name}</span>
                </p>
              ) : (
                <span />
              )}
              {profile?.gameCount && (
                <p className="shrink-0 space-x-1 align-baseline">
                  <span className="font-mono text-sm font-semibold">{profile.gameCount}</span>
                  <span className="text-xs text-foreground/60">{locale["games"]}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      ),
    };
  },
);
