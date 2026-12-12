import "server-only";
import { SpotifyApi, type Track } from "@spotify/web-api-ts-sdk";
import { cacheLife, cacheTag } from "next/cache";

import { env } from "@/lib/env";

let spotifyClient: SpotifyApi | null = null;

const getSpotifyClient = (): SpotifyApi | null => {
  const clientId = env.SPOTIFY_CLIENT_ID;
  const clientSecret = env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    console.warn("SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET is not configured; skipping Spotify API request.");
    return null;
  }

  if (!spotifyClient) {
    spotifyClient = SpotifyApi.withClientCredentials(clientId, clientSecret);
  }

  return spotifyClient;
};

export const extractTrackId = (url: string) => url.match(/open\.spotify\.com\/track\/([a-zA-Z0-9]+)/)?.[1];

export const fetchTrackInfo = async (id?: string): Promise<Track | null> => {
  "use cache";

  cacheLife("weeks");
  cacheTag("spotify-track", `spotify-track-${id ?? "unknown"}`);

  if (!id) {
    console.error("Invalid track ID provided to fetchTrackInfo");
    return null;
  }

  const client = getSpotifyClient();
  if (!client) return null;

  try {
    return await client.tracks.get(id);
  } catch (error) {
    console.error(`Error fetching Spotify track info for ID ${id}:`, error);
    return null;
  }
};
