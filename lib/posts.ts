import { readdirSync } from "node:fs";
import { join } from "node:path";

export interface PostMeta {
  slug: string;
  title: string;
  created: string;
  description?: string;
  coverImage?: string;
}

export const getAllSlugs = (): string[] =>
  readdirSync(join(process.cwd(), "content"))
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));

export const getAllPosts = async (): Promise<PostMeta[]> => {
  const slugs = getAllSlugs();

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const { metadata } = await import(`@/content/${slug}.mdx`);
      return { slug, ...metadata } satisfies PostMeta;
    }),
  );

  return posts.sort((a, b) => new Date(b.created).getTime() - new Date(a.created).getTime());
};
