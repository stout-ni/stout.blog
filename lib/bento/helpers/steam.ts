/* cSpell:disable */

import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { env } from "@/lib/env";

const STEAM_API_BASE = "https://api.steampowered.com";
const STEAM_CDN_BASE = "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps";
const STEAM_ID64_PATTERN = /^\d{17}$/;
const DEFAULT_GAME_LIMIT = 4;
const REQUEST_TIMEOUT_MS = 8_000;

export interface SteamGame {
  appid: number;
  name: string;
  headerUrl: string;
  playtime2Weeks?: number;
  playtimeForever: number;
}

export interface SteamProfileData {
  steamId: string;
  personaName: string;
  profileUrl: string;
  avatarUrl: string;
  personaState: number;
  currentGame?: {
    id: string;
    name: string;
  };
  gameCount?: number;
  games: SteamGame[];
}

export const getSteamProfileUrl = (identity: string) =>
  STEAM_ID64_PATTERN.test(identity)
    ? `https://steamcommunity.com/profiles/${identity}`
    : `https://steamcommunity.com/id/${identity}`;

const getGameHeaderUrl = (appid: number) => `${STEAM_CDN_BASE}/${appid}/header.jpg`;

const resolveSteamId = async (identity: string, apiKey: string): Promise<string | null> => {
  if (STEAM_ID64_PATTERN.test(identity)) {
    return identity;
  }

  const url = new URL(`${STEAM_API_BASE}/ISteamUser/ResolveVanityURL/v1/`);
  url.searchParams.set("key", apiKey);
  url.searchParams.set("vanityurl", identity);
  url.searchParams.set("url_type", "1");

  const response = await fetch(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  if (!response.ok) {
    console.error(`Steam ResolveVanityURL failed (${response.status}):`, await response.text());
    return null;
  }

  const { response: data } = await response.json();
  if (data.success !== 1 || !data.steamid) {
    console.error(`Could not resolve Steam vanity URL "${identity}" (success=${data.success}).`);
    return null;
  }

  return data.steamid;
};

/**
 * Fetches a Steam player's profile summary, recently played games, and owned
 * game library via the official Steam Web API (`ISteamUser` & `IPlayerService`).
 *
 * Accepts either a 64-bit SteamID or a custom vanity URL identifier.
 */
export const fetchSteamProfile = async (
  identity: string,
  limit = DEFAULT_GAME_LIMIT,
): Promise<SteamProfileData | null> => {
  "use cache";

  cacheLife("hours");
  cacheTag(`steam-profile-${identity}`);

  const apiKey = env.STEAM_API_KEY;
  if (!apiKey) {
    console.warn("STEAM_API_KEY is not configured; skipping Steam API request.");
    return null;
  }

  try {
    const steamId = await resolveSteamId(identity, apiKey);
    if (!steamId) return null;

    const summaryUrl = new URL(`${STEAM_API_BASE}/ISteamUser/GetPlayerSummaries/v2/`);
    summaryUrl.searchParams.set("key", apiKey);
    summaryUrl.searchParams.set("steamids", steamId);

    const recentUrl = new URL(`${STEAM_API_BASE}/IPlayerService/GetRecentlyPlayedGames/v1/`);
    recentUrl.searchParams.set("key", apiKey);
    recentUrl.searchParams.set("steamid", steamId);
    recentUrl.searchParams.set("count", String(limit));

    const ownedUrl = new URL(`${STEAM_API_BASE}/IPlayerService/GetOwnedGames/v1/`);
    ownedUrl.searchParams.set("key", apiKey);
    ownedUrl.searchParams.set("steamid", steamId);
    ownedUrl.searchParams.set("include_appinfo", "true");
    ownedUrl.searchParams.set("include_played_free_games", "true");

    const [summaryRes, recentRes, ownedRes] = await Promise.all([
      fetch(summaryUrl, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }),
      fetch(recentUrl, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }),
      fetch(ownedUrl, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }),
    ]);

    if (!summaryRes.ok) {
      console.error(`Steam GetPlayerSummaries failed (${summaryRes.status}):`, await summaryRes.text());
      return null;
    }

    const { response: summaryData } = await summaryRes.json();
    const player = summaryData?.players?.[0];
    if (!player) return null;

    const gamesById = new Map<number, SteamGame>();

    if (recentRes.ok) {
      const { response: recentData } = await recentRes.json();
      for (const game of recentData.games ?? []) {
        if (!game.name) continue;

        gamesById.set(game.appid, {
          appid: game.appid,
          name: game.name,
          headerUrl: getGameHeaderUrl(game.appid),
          playtime2Weeks: game.playtime_2weeks,
          playtimeForever: game.playtime_forever,
        });
      }
    }

    let gameCount: number | undefined;
    if (ownedRes.ok) {
      const { response: ownedData } = await ownedRes.json();
      gameCount = ownedData.game_count;

      if (gamesById.size < limit) {
        const topOwned = [...(ownedData.games ?? [])].sort((a, b) => b.playtime_forever - a.playtime_forever);
        for (const game of topOwned) {
          if (gamesById.size >= limit) break;
          if (!game.name || gamesById.has(game.appid)) continue;
          gamesById.set(game.appid, {
            appid: game.appid,
            name: game.name,
            headerUrl: getGameHeaderUrl(game.appid),
            playtimeForever: game.playtime_forever,
          });
        }
      }
    }

    return {
      steamId: player.steamid,
      personaName: player.personaname,
      profileUrl: player.profileurl,
      avatarUrl: player.avatarfull,
      personaState: player.personastate,
      currentGame:
        player.gameid && player.gameextrainfo ? { id: player.gameid, name: player.gameextrainfo } : undefined,
      gameCount,
      games: [...gamesById.values()].slice(0, limit),
    };
  } catch (error) {
    console.error(`Error fetching Steam profile for "${identity}":`, error);
    return null;
  }
};
