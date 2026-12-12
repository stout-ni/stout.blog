import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";

import bentoConfig from "./bento.config.json";

export const ContactSection = ({ lang }: { lang: string }) => {
  const config = parseBentoConfig(bentoConfig);

  return (
    <section id="contact" className="flex flex-col items-center px-16 py-16">
      <div className="mb-16 max-w-lg space-y-4">
        <h3 className="text-2xl leading-tight font-medium">Get in Touch</h3>
        <p className="text-lg leading-relaxed font-medium text-foreground/70">
          Whether you want to discuss distributed systems, swap film recommendations, or grab a sour beer if we're in
          the same city—my inbox and DMs are always open.
        </p>
      </div>
      <div className="grid grid-cols-[1fr_minmax(auto,1080px)_1fr]">
        <Bento className="col-start-2" config={config} lang={lang} />
      </div>
    </section>
  );
};
