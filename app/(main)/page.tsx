import { Bento } from "@/lib/bento";
import { parseBentoConfig } from "@/lib/bento/types/schema";

import bentoConfig from "./bento.config.json";

export default async () => {
  const config = parseBentoConfig(bentoConfig);

  return (
    <div className="grid grid-cols-[1fr_minmax(auto,1280px)_1fr]">
      <div className="col-start-2">
        <section>
          <Bento config={config} />
        </section>
      </div>
    </div>
  );
};
