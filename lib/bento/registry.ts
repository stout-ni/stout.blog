import { bangumiHandler } from "./handlers/handler-bangumi";
import { blogHandler } from "./handlers/handler-blog";
import { coordinatesHandler } from "./handlers/handler-coordinates";
import { customHandler } from "./handlers/handler-custom";
import { emailHandler } from "./handlers/handler-email";
import { githubHandler } from "./handlers/handler-github";
import { imageHandler } from "./handlers/handler-image";
import { instagramHandler } from "./handlers/handler-instagram";
import { letterboxdHandler } from "./handlers/handler-letterboxd";
import { linkHandler } from "./handlers/handler-link";
import { steamHandler } from "./handlers/handler-steam";
import { textHandler } from "./handlers/handler-text";
import { trackHandler } from "./handlers/handler-track";
import { visitedCountriesHandler } from "./handlers/handler-visited-countries";
import { xHandler } from "./handlers/handler-x";

import type { BentoHandler, BentoRawItem, BentoType } from "./types";

const HANDLERS_BY_TYPE: Record<BentoType, readonly BentoHandler[]> = {
  custom: [visitedCountriesHandler, customHandler],
  link: [bangumiHandler, coordinatesHandler, letterboxdHandler, trackHandler, linkHandler],
  identity: [emailHandler, githubHandler, instagramHandler, steamHandler, xHandler],
  image: [imageHandler],
  text: [textHandler],
  blog: [blogHandler],
};

export const resolveBentoHandler = (item: BentoRawItem): BentoHandler | undefined =>
  HANDLERS_BY_TYPE[item.type].find((handler) => handler.match(item));
