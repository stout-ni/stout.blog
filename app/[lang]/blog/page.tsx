import { Bento } from "@/lib/bento";
import { getAllPosts } from "@/lib/posts";

import type { BentoRawItem } from "@/lib/bento/types";

export default async ({ params }: PageProps<"/[lang]/blog">) => {
  const { lang } = await params;

  const posts = await getAllPosts();
  const bentoConfig: BentoRawItem[] = posts.map((post) => ({
    type: "blog",
    title: post.title,
    description: post.description,
    coverImage: post.coverImage,
    url: `/blog/${post.slug}`,
  }));

  return <Bento config={bentoConfig} lang={lang} />;
};
