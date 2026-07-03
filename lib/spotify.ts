import { SpotifyApi, type Track } from "@spotify/web-api-ts-sdk";

let spotifyApi: SpotifyApi | null = null;

const getSpotifyApi = (): SpotifyApi | null => {
  if (spotifyApi) {
    return spotifyApi;
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    console.error("SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET is missing");
    return null;
  }

  try {
    spotifyApi = SpotifyApi.withClientCredentials(clientId, clientSecret);
    return spotifyApi;
  } catch (error) {
    console.error("Failed to initialize Spotify SDK:", error);
    return null;
  }
};

export const getTraceInfo = async (songId: string): Promise<Track | null> => {
  if (!songId || typeof songId !== "string") {
    console.error("Invalid songId provided to getTraceInfo");
    return null;
  }

  const api = getSpotifyApi();
  if (!api) {
    return null;
  }

  try {
    const track = await api.tracks.get(songId);
    return track;
  } catch (error) {
    console.error(`Error fetching Spotify track info for ID ${songId}:`, error);
    return null;
  }
};
