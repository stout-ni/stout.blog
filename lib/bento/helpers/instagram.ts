import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";

import { env } from "@/lib/env";

const INSTAGRAM_GRAPH_API_VERSION = "v22.0";
const INSTAGRAM_GRAPH_API_BASE = `https://graph.instagram.com/${INSTAGRAM_GRAPH_API_VERSION}`;
const DEFAULT_POST_LIMIT = 6;
const REQUEST_TIMEOUT_MS = 8_000;

const InstagramProfileSchema = z.object({
  id: z.string(),
  user_id: z.string().optional(),
  username: z.string(),
  name: z.string().optional(),
  profile_picture_url: z.url().optional(),
  media_count: z.number().optional(),
});

const InstagramMediaItemSchema = z.object({
  id: z.string(),
  caption: z.string().optional(),
  media_type: z.enum(["IMAGE", "VIDEO", "CAROUSEL_ALBUM"]),
  media_url: z.url().optional(),
  thumbnail_url: z.url().optional(),
  permalink: z.url(),
  timestamp: z.string().optional(),
});

const InstagramMediaResponseSchema = z.object({
  data: z.array(InstagramMediaItemSchema),
});

const InstagramTokenRefreshSchema = z.object({
  access_token: z.string(),
  token_type: z.string(),
  expires_in: z.number(),
});

export interface InstagramPost {
  id: string;
  caption?: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  imageUrl: string;
  permalink: string;
  timestamp?: string;
}

export interface InstagramProfileData {
  id: string;
  username: string;
  name?: string;
  avatarUrl?: string;
  mediaCount?: number;
  posts: InstagramPost[];
}

const resolvePostImageUrl = (item: z.infer<typeof InstagramMediaItemSchema>): string | undefined => {
  if (item.media_type === "VIDEO") {
    return item.thumbnail_url;
  }

  return item.media_url ?? item.thumbnail_url;
};

/**
 * Fetches the authenticated Instagram Professional (Business/Creator) account's
 * profile avatar and latest media posts using the official Instagram API with
 * Instagram Login (`graph.instagram.com`).
 *
 * Requires `INSTAGRAM_ACCESS_TOKEN` (a User Access Token granted the
 * `instagram_business_basic` scope).
 */
export const fetchInstagramProfile = async (limit = DEFAULT_POST_LIMIT): Promise<InstagramProfileData | null> => {
  "use cache";

  cacheLife("hours");
  cacheTag("instagram-profile");

  const accessToken = env.INSTAGRAM_ACCESS_TOKEN;

  if (!accessToken) {
    console.warn("INSTAGRAM_ACCESS_TOKEN is not configured; skipping Instagram API request.");
    return null;
  }

  try {
    const profileUrl = new URL(`${INSTAGRAM_GRAPH_API_BASE}/me`);
    profileUrl.searchParams.set("fields", "id,user_id,username,name,profile_picture_url,media_count");
    profileUrl.searchParams.set("access_token", accessToken);

    const mediaUrl = new URL(`${INSTAGRAM_GRAPH_API_BASE}/me/media`);
    mediaUrl.searchParams.set("fields", "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp");
    mediaUrl.searchParams.set("limit", String(limit));
    mediaUrl.searchParams.set("access_token", accessToken);

    const [profileRes, mediaRes] = await Promise.all([
      fetch(profileUrl, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }),
      fetch(mediaUrl, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }),
    ]);

    if (!profileRes.ok) {
      const errorBody = await profileRes.text();
      console.error(`Instagram profile request failed (${profileRes.status}):`, errorBody);
      return null;
    }

    const profile = InstagramProfileSchema.parse(await profileRes.json());

    let posts: InstagramPost[] = [];
    if (mediaRes.ok) {
      const media = InstagramMediaResponseSchema.parse(await mediaRes.json());
      posts = media.data.reduce<InstagramPost[]>((acc, item) => {
        const imageUrl = resolvePostImageUrl(item);
        if (imageUrl) {
          acc.push({
            id: item.id,
            caption: item.caption,
            mediaType: item.media_type,
            imageUrl,
            permalink: item.permalink,
            timestamp: item.timestamp,
          });
        }
        return acc;
      }, []);
    } else {
      const errorBody = await mediaRes.text();
      console.error(`Instagram media request failed (${mediaRes.status}):`, errorBody);
    }

    return {
      id: profile.user_id ?? profile.id,
      username: profile.username,
      name: profile.name,
      avatarUrl: profile.profile_picture_url,
      mediaCount: profile.media_count,
      posts,
    };
  } catch (error) {
    console.error("Error fetching Instagram profile and media:", error);
    return null;
  }
};

/**
 * Refreshes a long-lived Instagram User Access Token (valid for 60 days)
 * via the official `ig_refresh_token` endpoint.
 */
export const refreshInstagramToken = async (accessToken = env.INSTAGRAM_ACCESS_TOKEN) => {
  if (!accessToken) {
    return null;
  }

  try {
    const refreshUrl = new URL("https://graph.instagram.com/refresh_access_token");
    refreshUrl.searchParams.set("grant_type", "ig_refresh_token");
    refreshUrl.searchParams.set("access_token", accessToken);

    const response = await fetch(refreshUrl, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Instagram token refresh failed (${response.status}):`, errorBody);
      return null;
    }

    return InstagramTokenRefreshSchema.parse(await response.json());
  } catch (error) {
    console.error("Error refreshing Instagram access token:", error);
    return null;
  }
};
