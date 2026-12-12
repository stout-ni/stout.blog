import type { SteamProfileData } from "@/lib/bento/helpers/steam";

interface SteamProfileProps {
  games?: SteamProfileData["games"];
}

const PLACEHOLDER_SLOTS = Array.from({ length: 4 }, (_, index) => index);

const formatPlaytime = (minutes: number) => {
  if (minutes < 60) return `${minutes}m`;
  const hours = minutes / 60;
  return hours >= 100 ? `${Math.round(hours)}h` : `${hours.toFixed(1)}h`;
};

export const GameGallery = ({ games = [] }: SteamProfileProps) => (
  <div className="flex min-h-0 flex-1 flex-col gap-4">
    {games.length > 0
      ? games.map((game) => (
          <div key={game.appid} className="relative min-h-0 flex-1 overflow-hidden rounded-sm bg-muted">
            {/* oxlint-disable-next-line next/no-img-element */}
            <img src={game.headerUrl} alt={game.name} className="size-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-black/80 via-black/40 to-transparent px-2.5 pt-6 pb-2 text-white">
              <span className="truncate text-xs font-medium">{game.name}</span>
              <span className="shrink-0 font-mono text-[11px] text-white/80">
                {formatPlaytime(game.playtimeForever)}
              </span>
            </div>
          </div>
        ))
      : PLACEHOLDER_SLOTS.map((slot) => <div key={slot} className="min-h-0 flex-1 rounded-sm bg-muted/50" />)}
  </div>
);
