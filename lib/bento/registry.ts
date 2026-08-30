import { blogHandler } from "./handlers/handler-blog";
import { coordinatesHandler } from "./handlers/handler-coordinates";
import { customHandler } from "./handlers/handler-custom";
import { emailHandler } from "./handlers/handler-email";
import { githubHandler } from "./handlers/handler-github";
import { imageHandler } from "./handlers/handler-image";
import { linkHandler } from "./handlers/handler-link";
import { textHandler } from "./handlers/handler-text";
import { trackHandler } from "./handlers/handler-track";

import type { BentoHandler } from "./types";

export const registry: BentoHandler[] = [
  customHandler,
  coordinatesHandler,
  emailHandler,
  githubHandler,
  imageHandler,
  trackHandler,
  textHandler,
  blogHandler,
  linkHandler,
];
