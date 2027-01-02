import { SectionHeader } from "@/core/components/ui/section-header";
import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";
import { getLocale } from "@/lib/locale";

import bentoConfig from "./bento.config.json";

const HOBBY_BENTO_CONFIG = parseBentoConfig(bentoConfig);

export const HobbySection = async ({ lang }: { lang: string }) => {
  const locale = await getLocale(lang);

  return (
    <section className="relative z-10 flex flex-col items-center px-6 py-16 sm:px-16">
      <div className="grid w-full grid-cols-[1fr_minmax(auto,1080px)_1fr]">
        <SectionHeader
          className="col-start-2"
          title={locale["hobby-section-title"]}
          description={locale["hobby-section-content"]}
        />
      </div>
      <div className="grid w-full grid-cols-[1fr_minmax(auto,1080px)_1fr]">
        <Bento className="col-start-2" config={HOBBY_BENTO_CONFIG} lang={lang} />
      </div>
    </section>
  );
};
