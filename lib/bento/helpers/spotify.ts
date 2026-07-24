import "server-only";
import { SpotifyApi, type Track } from "@spotify/web-api-ts-sdk";
import { cacheLife, cacheTag } from "next/cache";

import { env } from "@/lib/env";

const spotify = SpotifyApi.withClientCredentials(env.SPOTIFY_CLIENT_ID, env.SPOTIFY_CLIENT_SECRET);

export const extractTrackId = (url: string) => url.match(/open\.spotify\.com\/track\/([a-zA-Z0-9]+)/)?.[1];

export const fetchTrackInfo = async (id?: string): Promise<Track | null> => {
  "use cache";

  cacheLife("weeks");
  cacheTag(`spotify-track-${id}`);

  if (!id || typeof id !== "string") {
    console.error("Invalid id provided to getTraceInfo");
    return null;
  }

  try {
    const track = await spotify.tracks.get(id);
    return track;
  } catch (error) {
    console.error(`Error fetching Spotify track info for ID ${id}:`, error);
    return null;
  }
};
