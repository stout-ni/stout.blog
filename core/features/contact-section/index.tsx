import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";
import { getLocale } from "@/lib/locale";

import bentoConfig from "./bento.config.json";

const CONTACT_BENTO_CONFIG = parseBentoConfig(bentoConfig);

export const ContactSection = async ({ lang }: { lang: string }) => {
  const locale = await getLocale(lang);

  return (
    <section id="contact" className="relative z-10 flex flex-col items-center px-6 py-16 sm:px-16">
      <div className="mb-16 max-w-lg space-y-4">
        <h2 className="text-2xl leading-tight font-medium">{locale["contact-section-title"]}</h2>
        <p className="text-lg leading-relaxed font-medium text-foreground/70">{locale["contact-section-content"]}</p>
      </div>
      <div className="grid w-full grid-cols-[1fr_minmax(auto,1080px)_1fr]">
        <Bento className="col-start-2" config={CONTACT_BENTO_CONFIG} lang={lang} />
      </div>
    </section>
  );
};
