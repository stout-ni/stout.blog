import { ArticleSection } from "@/core/features/article-section";
import { CareerSection } from "@/core/features/career-section";
import { HeroSection } from "@/core/features/hero-section";

export default async ({ params }: PageProps<"/[lang]">) => {
  const { lang } = await params;
  const { default: Article } = await import(`@/content/0-introduction/${lang}.md`);

  return (
    <div className="flex w-full flex-col">
      <HeroSection />
      <ArticleSection>
        <Article />
      </ArticleSection>
      <CareerSection />
    </div>
  );
};
