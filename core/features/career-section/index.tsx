import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";

import bentoConfig from "./bento.config.json";

const CAREER_BENTO_CONFIG = parseBentoConfig(bentoConfig);

export const CareerSection = ({ lang }: { lang: string }) => (
  <section className="relative z-10 grid grid-cols-[1fr_minmax(auto,1080px)_1fr] px-6 py-16 sm:px-16">
    <Bento className="col-start-2" config={CAREER_BENTO_CONFIG} lang={lang} />
  </section>
);
