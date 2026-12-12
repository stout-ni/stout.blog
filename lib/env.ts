import { z } from "zod";

const EnvSchema = z.object({
  SPOTIFY_CLIENT_ID: z.string().min(1, "SPOTIFY_CLIENT_ID is required"),
  SPOTIFY_CLIENT_SECRET: z.string().min(1, "SPOTIFY_CLIENT_SECRET is required"),
  GITHUB_TOKEN: z.string().min(1, "GITHUB_TOKEN is required"),
  INSTAGRAM_ACCESS_TOKEN: z.string().min(1, "INSTAGRAM_ACCESS_TOKEN is required"),
  STEAM_API_KEY: z.string().min(1, "STEAM_API_KEY is required"),
});

export const env = EnvSchema.parse(process.env);
