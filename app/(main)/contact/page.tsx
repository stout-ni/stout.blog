import { Bento } from "@/features/bento";
import { parseBentoConfig } from "@/features/bento/schema";

import bentoConfig from "./bento.config.json";

export default async () => {
  const config = parseBentoConfig(bentoConfig);

  return <Bento className="flex-1" config={config} />;
};
