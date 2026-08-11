import Image from "next/image";
import { notFound } from "next/navigation";

import { getAllSlugs } from "@/lib/posts";

export const generateStaticParams = () => getAllSlugs().map((slug) => ({ slug }));

export default async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const slugs = getAllSlugs();

  if (!slugs.includes(slug)) {
    notFound();
  }

  const { metadata, default: Content } = await import(`@/content/${slug}.mdx`);

  return (
    <div className="grid grid-cols-[1fr_minmax(auto,768px)_1fr]">
      <article className="col-start-2 flex w-full flex-col items-stretch">
        <div className="flex min-h-[clamp(250px,50dvh,375px)] flex-col justify-end">
          <h1 className="text-4xl font-bold">{metadata.title}</h1>
          <time className="mt-2 block text-sm text-muted-foreground">{metadata.created}</time>
          {metadata.description && <p className="mt-2 text-lg text-muted-foreground">{metadata.description}</p>}
        </div>

        {metadata.coverImage && (
          <div className="relative mb-8 aspect-video overflow-hidden rounded-lg">
            <Image
              src={metadata.coverImage}
              alt={metadata.title}
              fill
              className="object-cover"
              sizes="(max-width: 672px) 100vw, 672px"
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
