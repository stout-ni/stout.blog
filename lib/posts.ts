import { cache } from "react";

import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { readdirSync } from "node:fs";
import { join } from "node:path";

export interface PostMeta {
  slug: string;
  title: string;
  created: string;
  description?: string;
  coverImage?: string;
}

const CONTENT_DIR = join(process.cwd(), "content");

export const getAllSlugs = cache((): string[] =>
  readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
    .sort(),
);

export const getPostMeta = async (slug: string): Promise<PostMeta | null> => {
  "use cache";

  cacheLife("days");
  cacheTag("posts", `post-${slug}`);

  if (!getAllSlugs().includes(slug)) {
    return null;
  }

  const { metadata } = (await import(`@/content/${slug}.mdx`)) as { metadata: Omit<PostMeta, "slug"> };
  return { slug, ...metadata };
};

export const getAllPosts = async (): Promise<PostMeta[]> => {
  "use cache";

  cacheLife("days");
  cacheTag("posts");

  const slugs = getAllSlugs();

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const { metadata } = (await import(`@/content/${slug}.mdx`)) as { metadata: Omit<PostMeta, "slug"> };
      return { slug, ...metadata } satisfies PostMeta;
    }),
  );

  return posts.sort((a, b) => Date.parse(b.created) - Date.parse(a.created));
};
