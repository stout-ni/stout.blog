import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";

import bentoConfig from "./bento.config.json";

export const HobbySection = ({ lang }: { lang: string }) => {
  const config = parseBentoConfig(bentoConfig);

  return (
    <section className="flex flex-col items-center px-16 py-16">
      <div className="mb-16 max-w-lg space-y-4">
        <h3 className="text-2xl leading-tight font-medium">Beyond the Screen</h3>
        <p className="text-lg leading-relaxed font-medium text-foreground/70">
          Stepping away from code to explore the world on a gap year—collecting stories through cinema, books, heavy
          riffs, and unfamiliar streets.
        </p>
      </div>
      <div className="grid grid-cols-[1fr_minmax(auto,1080px)_1fr]">
        <Bento className="col-start-2" config={config} lang={lang} />
      </div>
    </section>
  );
};
