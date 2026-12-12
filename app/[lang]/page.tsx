import { ArticleSection } from "@/core/features/article-section";
import { CareerSection } from "@/core/features/career-section";
import { ContactSection } from "@/core/features/contact-section";
import { HeroSection } from "@/core/features/hero-section";
import { HobbySection } from "@/core/features/hobby-section";

export default async ({ params }: PageProps<"/[lang]">) => {
  const { lang } = await params;
  const { default: Article } = await import(`@/content/0-introduction/${lang}.md`);

  return (
    <div className="flex w-full flex-col">
      <HeroSection />
      <ArticleSection>
        <Article />
      </ArticleSection>
      <CareerSection lang={lang} />
      <ContactSection lang={lang} />
      <HobbySection lang={lang} />
    </div>
  );
};
