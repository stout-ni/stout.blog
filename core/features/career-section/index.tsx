import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";

import bentoConfig from "./bento.config.json";

export const CareerSection = ({ lang }: { lang: string }) => {
  const config = parseBentoConfig(bentoConfig);

  return (
    <section className="grid grid-cols-[1fr_minmax(auto,1080px)_1fr] px-16 py-16">
      <Bento className="col-start-2" config={config} lang={lang} />
    </section>
  );
};
