import { z } from "zod";

const schema = z.object({
  SPOTIFY_CLIENT_ID: z.string().min(1, "SPOTIFY_CLIENT_ID is required"),
  SPOTIFY_CLIENT_SECRET: z.string().min(1, "SPOTIFY_CLIENT_SECRET is required"),
  GITHUB_TOKEN: z.string().min(1, "GITHUB_TOKEN is required"),
});

const parseEnv = () => {
  const result = schema.safeParse(process.env);

  if (!result.success) {
    console.error("❌ Invalid environment variables:", result.error.format());
    throw new Error("Invalid environment variables configuration.");
  }

  return result.data;
};

export const env = parseEnv();
