import { env } from "@/core/configs/env";
import { SpotifyApi, type Track } from "@spotify/web-api-ts-sdk";

const spotify = SpotifyApi.withClientCredentials(env.SPOTIFY_CLIENT_ID, env.SPOTIFY_CLIENT_SECRET);

export const getTraceInfo = async (songId: string): Promise<Track | null> => {
  if (!songId || typeof songId !== "string") {
    console.error("Invalid songId provided to getTraceInfo");
    return null;
  }

  try {
    const track = await spotify.tracks.get(songId);
    return track;
  } catch (error) {
    console.error(`Error fetching Spotify track info for ID ${songId}:`, error);
    return null;
  }
};
