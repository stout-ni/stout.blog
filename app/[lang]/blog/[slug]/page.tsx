import Image from "next/image";
import { notFound } from "next/navigation";

import { getAllSlugs, getPostMeta } from "@/lib/posts";

import type { Metadata } from "next";

export const generateStaticParams = () => getAllSlugs().map((slug) => ({ slug }));

export const generateMetadata = async ({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> => {
  const { slug } = await params;
  const post = await getPostMeta(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
  };
};

export default async ({ params }: PageProps<"/[lang]/blog/[slug]">) => {
  const { slug } = await params;
  const slugs = getAllSlugs();

  if (!slugs.includes(slug)) {
    notFound();
  }

  const { metadata, default: Content } = await import(`@/content/${slug}.mdx`);

  return (
    <div className="grid grid-cols-[1fr_minmax(auto,768px)_1fr] px-6 sm:px-8">
      <article className="col-start-2 flex w-full flex-col items-stretch">
        <div className="flex min-h-[clamp(250px,50dvh,375px)] flex-col justify-end">
          <h1 className="text-4xl font-bold">{metadata.title}</h1>
          <time dateTime={metadata.created} className="mt-2 block text-sm text-muted-foreground">
            {metadata.created}
          </time>
          {metadata.description && <p className="mt-2 text-lg text-muted-foreground">{metadata.description}</p>}
        </div>

        {metadata.coverImage && (
          <div className="relative mb-8 aspect-video overflow-hidden rounded-lg">
            <Image
              src={metadata.coverImage}
              alt={metadata.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        )}

        <div className="py-12 leading-relaxed tracking-wide">
          <Content />
        </div>
      </article>
    </div>
  );
};
