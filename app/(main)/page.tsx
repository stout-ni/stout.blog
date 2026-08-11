import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";

import bentoConfig from "./bento.config.json";

export default async () => {
  const config = parseBentoConfig(bentoConfig);

  return (
    <div className="grid grid-cols-[1fr_minmax(auto,1080px)_1fr]">
      <section className="col-start-2">
        <Bento config={config} />
      </section>
    </div>
  );
};
