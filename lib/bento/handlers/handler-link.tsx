import { defineHandler } from "../helpers/factory";
import { fetchOpenGraphData } from "../helpers/open-graph";

import type { BentoHandler, BentoTypeOf } from "../types";

export const linkHandler: BentoHandler = defineHandler<"link">(
  (item): item is BentoTypeOf<"link"> => item.type === "link" && !!item.url,
  async ({ title, description, url }) => {
    const { title: ogTitle, siteName, image } = await fetchOpenGraphData(url);

    return {
      name: title || siteName,
      description: description || ogTitle,
      background: image ? (
        // oxlint-disable-next-line next/no-img-element
        <img className="transition-transform group-hover:scale-110" src={image} alt="background" loading="lazy" />
      ) : null,
      href: url,
    };
  },
);
