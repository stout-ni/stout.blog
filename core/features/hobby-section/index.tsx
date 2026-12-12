import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";
import { getLocale } from "@/lib/locale";

import bentoConfig from "./bento.config.json";

export const HobbySection = async ({ lang }: { lang: string }) => {
  const locale = await getLocale(lang);

  const config = parseBentoConfig(bentoConfig);

  return (
    <section className="flex flex-col items-center px-16 py-16">
      <div className="mb-16 max-w-lg space-y-4">
        <h3 className="text-2xl leading-tight font-medium">{locale["hobby-section-title"]}</h3>
        <p className="text-lg leading-relaxed font-medium text-foreground/70">{locale["hobby-section-content"]}</p>
      </div>
      <div className="grid grid-cols-[1fr_minmax(auto,1080px)_1fr]">
        <Bento className="col-start-2" config={config} lang={lang} />
      </div>
    </section>
  );
};
