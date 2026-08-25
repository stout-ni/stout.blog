import { ArticleSection } from "@/core/features/article-section";
import { HeroSection } from "@/core/features/hero-section";
import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";

import bentoConfig from "./bento.config.json";

export default async () => {
  const config = parseBentoConfig(bentoConfig);

  return (
    <div className="flex w-full flex-col">
      <HeroSection />
      <ArticleSection />
      <section className="grid grid-cols-[1fr_minmax(auto,1080px)_1fr] px-16">
        <Bento className="col-start-2" config={config} />
      </section>
      <div className="h-screen"></div>
    </div>
  );
};
