import "server-only";
import { z } from "zod";

const optionalNonEmptyString = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().trim().min(1).optional(),
);

const EnvSchema = z.object({
  SPOTIFY_CLIENT_ID: optionalNonEmptyString,
  SPOTIFY_CLIENT_SECRET: optionalNonEmptyString,
  GITHUB_TOKEN: optionalNonEmptyString,
  INSTAGRAM_ACCESS_TOKEN: optionalNonEmptyString,
  STEAM_API_KEY: optionalNonEmptyString,
});

export type Env = z.infer<typeof EnvSchema>;

let cachedEnv: Env | null = null;

export const getEnv = (): Env => {
  if (!cachedEnv) {
    cachedEnv = EnvSchema.parse(process.env);
  }
  return cachedEnv;
};

export const env: Env = new Proxy({} as Env, {
  get(_, prop: keyof Env) {
    return getEnv()[prop];
  },
});
