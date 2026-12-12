import { Bento } from "@/lib/bento";
import { localizeHref } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { getAllPosts } from "@/lib/posts";

import type { BentoItemInput } from "@/lib/bento/types";
import type { Metadata } from "next";

export const generateMetadata = async ({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> => {
  const { lang } = await params;
  const locale = await getLocale(lang);

  return {
    title: `${locale["navigation-blog"]} — ${locale["metadata-title"]}`,
    description: locale["metadata-description"],
  };
};

export default async ({ params }: PageProps<"/[lang]/blog">) => {
  const { lang } = await params;

  const posts = await getAllPosts();
  const bentoConfig: BentoItemInput[] = posts.map((post) => ({
    id: `blog-${post.slug}`,
    type: "blog",
    title: post.title,
    description: post.description,
    coverImage: post.coverImage,
    url: localizeHref(lang, `/blog/${post.slug}`),
  }));

  return (
    <section className="grid min-h-screen grid-cols-[1fr_minmax(auto,1080px)_1fr] px-6 pt-28 pb-16 sm:px-16">
      <Bento className="col-start-2" config={bentoConfig} lang={lang} />
    </section>
  );
};
