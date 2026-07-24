import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const blogHandler: BentoHandler = defineHandler<"blog">(
  (item): item is BentoTypeOf<"blog"> => item.type === "blog",
  async ({ title, description, coverImage, url }) => ({
    name: title,
    description,
    background: coverImage ? (
      // oxlint-disable-next-line next/no-img-element
      <img className="transition-transform group-hover:scale-110" src={coverImage} alt="background" loading="lazy" />
    ) : null,
    href: url,
  }),
);
